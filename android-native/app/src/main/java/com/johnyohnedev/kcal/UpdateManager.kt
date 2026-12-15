package com.johnyohnedev.kcal

import android.app.PendingIntent
import android.content.Context
import android.content.Intent
import android.content.pm.PackageManager
import android.net.Uri
import android.os.Build
import android.provider.Settings
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableFloatStateOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.setValue
import androidx.core.content.FileProvider
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.withContext
import org.json.JSONObject
import java.io.File
import java.io.FileOutputStream
import java.net.HttpURLConnection
import java.net.URL
import java.security.MessageDigest

data class UpdateInfo(
    val version: String,
    val notes: String,
    val apkUrl: String,
    val sizeBytes: Long,
    val sha256: String
)

enum class UpdateStatus { IDLE, CHECKING, UP_TO_DATE, AVAILABLE, DOWNLOADING, READY, NEED_PERMISSION, ERROR }

/**
 * In-app updater.
 *
 * The source repo (JohnyOhnedev/KCAL) is private, so unauthenticated clients cannot read
 * its releases. Compiled APKs are therefore also published to a public, releases-only
 * mirror repo (JohnyOhnedev/KCAL-updates). This app checks that mirror's latest release,
 * downloads the APK with progress, verifies its SHA-256 and signing certificate, and
 * launches the system package installer.
 */
class UpdateController(context: Context) {
    private val appCtx = context.applicationContext

    var status by mutableStateOf(UpdateStatus.IDLE)
    var info by mutableStateOf<UpdateInfo?>(null)
    var progress by mutableFloatStateOf(0f)
    var downloadedBytes by mutableStateOf(0L)
    var totalBytes by mutableStateOf(0L)
    var errorMessage by mutableStateOf("")
    var apkFile by mutableStateOf<File?>(null)
    var lastChecked by mutableStateOf(0L)

    private val dir: File get() = File(appCtx.cacheDir, "updates").apply { mkdirs() }

    suspend fun check(currentVersion: String): Boolean {
        status = UpdateStatus.CHECKING
        errorMessage = ""
        return try {
            val found = withContext(Dispatchers.IO) { Updater.fetchLatest() }
            lastChecked = System.currentTimeMillis()
            if (found != null && Updater.compare(found.version, currentVersion) > 0) {
                info = found
                status = UpdateStatus.AVAILABLE
                true
            } else {
                info = null
                status = UpdateStatus.UP_TO_DATE
                false
            }
        } catch (e: Exception) {
            errorMessage = e.message ?: "Couldn't reach GitHub"
            status = UpdateStatus.ERROR
            false
        }
    }

    /** Downloads the update APK and validates checksum + signature. Returns true when ready to install. */
    suspend fun download(info: UpdateInfo, onProgress: (Float, Long, Long) -> Unit): Boolean {
        status = UpdateStatus.DOWNLOADING
        progress = 0f
        errorMessage = ""
        return try {
            val target = File(dir, "KCAL-${info.version}.apk")
            if (target.exists()) target.delete()
            withContext(Dispatchers.IO) {
                Updater.download(info, target) { done, total ->
                    downloadedBytes = done
                    totalBytes = total
                    progress = if (total > 0) (done.toFloat() / total).coerceIn(0f, 1f) else 0f
                    onProgress(progress, done, total)
                }
            }
            val checksumOk = withContext(Dispatchers.IO) {
                info.sha256.isBlank() || Updater.sha256(target).equals(info.sha256, ignoreCase = true)
            }
            if (!checksumOk) {
                target.delete()
                throw RuntimeException("Downloaded file failed integrity check")
            }
            if (!Updater.verifySameSignature(appCtx, target)) {
                target.delete()
                throw RuntimeException("Update package signature doesn't match this app")
            }
            apkFile = target
            progress = 1f
            status = UpdateStatus.READY
            true
        } catch (e: Exception) {
            errorMessage = e.message ?: "Download failed"
            status = UpdateStatus.ERROR
            false
        }
    }

    /** Try to launch the installer. Returns true if the installer was launched. */
    fun install(): Boolean {
        val file = apkFile ?: return false
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O && !appCtx.packageManager.canRequestPackageInstalls()) {
            status = UpdateStatus.NEED_PERMISSION
            Updater.openInstallPermissionSettings(appCtx)
            return false
        }
        status = UpdateStatus.READY
        return Updater.installApk(appCtx, file)
    }

    fun installAfterPermission(): Boolean {
        val file = apkFile ?: return false
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O && !appCtx.packageManager.canRequestPackageInstalls()) return false
        status = UpdateStatus.READY
        return Updater.installApk(appCtx, file)
    }
}

object Updater {
    private const val MIRROR_REPO = "JohnyOhnedev/KCAL-updates"
    const val RELEASES_PAGE = "https://github.com/JohnyOhnedev/KCAL/releases/latest"
    private const val API_LATEST = "https://api.github.com/repos/$MIRROR_REPO/releases/latest"
    private const val API_LIST = "https://api.github.com/repos/$MIRROR_REPO/releases?per_page=3"

    fun compare(a: String, b: String): Int {
        fun clean(v: String) = v.trim().removePrefix("v").substringBefore("-").split(".").map { it.toIntOrNull() ?: 0 }
        val pa = clean(a)
        val pb = clean(b)
        for (i in 0 until maxOf(pa.size, pb.size)) {
            val d = pa.getOrElse(i) { 0 } - pb.getOrElse(i) { 0 }
            if (d != 0) return if (d > 0) 1 else -1
        }
        return 0
    }

    private fun getJson(url: String): String {
        val conn = URL(url).openConnection() as HttpURLConnection
        conn.connectTimeout = 12000
        conn.readTimeout = 15000
        conn.setRequestProperty("Accept", "application/vnd.github+json")
        conn.setRequestProperty("User-Agent", "KCAL-Android")
        try {
            val code = conn.responseCode
            if (code != 200) throw RuntimeException(if (code == 404) "Update channel not found" else "GitHub returned HTTP $code")
            return conn.inputStream.bufferedReader().use { it.readText() }
        } finally {
            conn.disconnect()
        }
    }

    /** Returns the newest published update, or null if the channel has no releases. */
    fun fetchLatest(): UpdateInfo? {
        val body = getJson(API_LATEST)
        val o = JSONObject(body)
        val tag = o.optString("tag_name").trim().removePrefix("v")
        if (tag.isBlank()) return null
        val assets = o.optJSONArray("assets")
        var apkUrl = ""
        var size = 0L
        var sha = ""
        if (assets != null) {
            var bestIdx = -1
            for (i in 0 until assets.length()) {
                val a = assets.getJSONObject(i)
                val name = a.optString("name").lowercase()
                if (name.endsWith(".apk") && (name.contains("native") || bestIdx == -1)) {
                    if (bestIdx == -1 || name.contains("native")) {
                        bestIdx = i
                        apkUrl = a.optString("browser_download_url")
                        size = a.optLong("size")
                        val digest = a.optString("digest")
                        if (digest.startsWith("sha256:")) sha = digest.removePrefix("sha256:")
                    }
                }
            }
        }
        if (apkUrl.isBlank()) return null
        return UpdateInfo(
            version = tag,
            notes = o.optString("body", ""),
            apkUrl = apkUrl,
            sizeBytes = size,
            sha256 = sha
        )
    }

    fun download(info: UpdateInfo, target: File, onProgress: (Long, Long) -> Unit) {
        val conn = URL(info.apkUrl).openConnection() as HttpURLConnection
        conn.connectTimeout = 15000
        conn.readTimeout = 30000
        conn.instanceFollowRedirects = true
        conn.setRequestProperty("User-Agent", "KCAL-Android")
        try {
            val code = conn.responseCode
            if (code !in 200..299) throw RuntimeException("Download failed (HTTP $code)")
            val total = conn.contentLengthLong.takeIf { it > 0 } ?: info.sizeBytes
            var done = 0L
            var lastReport = 0L
            conn.inputStream.use { input ->
                FileOutputStream(target).use { out ->
                    val buf = ByteArray(16 * 1024)
                    while (true) {
                        val n = input.read(buf)
                        if (n <= 0) break
                        out.write(buf, 0, n)
                        done += n
                        if (done - lastReport >= 96 * 1024 || done == total) {
                            lastReport = done
                            onProgress(done, total)
                        }
                    }
                    out.flush()
                }
            }
            onProgress(done, if (total > 0) total else done)
        } finally {
            conn.disconnect()
        }
    }

    fun sha256(file: File): String {
        val md = MessageDigest.getInstance("SHA-256")
        file.inputStream().use { input ->
            val buf = ByteArray(16 * 1024)
            while (true) {
                val n = input.read(buf)
                if (n <= 0) break
                md.update(buf, 0, n)
            }
        }
        return md.digest().joinToString("") { "%02x".format(it) }
    }

    @Suppress("DEPRECATION")
    fun verifySameSignature(ctx: Context, apk: File): Boolean {
        return try {
            val pm = ctx.packageManager
            val our = pm.getPackageInfo(ctx.packageName, PackageManager.GET_SIGNING_CERTIFICATES)
            val archive = pm.getPackageArchiveInfo(apk.absolutePath, PackageManager.GET_SIGNING_CERTIFICATES) ?: return false
            if (archive.packageName != ctx.packageName) return false
            val ourSigs: List<String> = if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.P) {
                if (our.signingInfo?.hasMultipleSigners() == true)
                    our.signingInfo!!.apkContentsSigners.map { it.toByteArray().joinToString("") { b -> "%02x".format(b) } }
                else listOfNotNull(our.signingInfo?.signingCertificateHistory?.firstOrNull())
                    .map { it.toByteArray().joinToString("") { b -> "%02x".format(b) } }.ifEmpty {
                        our.signatures.map { it.toByteArray().joinToString("") { b -> "%02x".format(b) } }
                    }
            } else {
                our.signatures.map { it.toByteArray().joinToString("") { b -> "%02x".format(b) } }
            }
            val newSigs: List<String> = if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.P) {
                val si = archive.signingInfo
                val signers = si?.apkContentsSigners ?: archive.signatures ?: return false
                signers.map { it.toByteArray().joinToString("") { b -> "%02x".format(b) } }
            } else {
                (archive.signatures ?: return false).map { it.toByteArray().joinToString("") { b -> "%02x".format(b) } }
            }
            newSigs.any { it in ourSigs }
        } catch (e: Exception) {
            false
        }
    }

    fun installApk(ctx: Context, apk: File): Boolean {
        return try {
            val uri: Uri = FileProvider.getUriForFile(ctx, ctx.packageName + ".updates", apk)
            val intent = Intent(Intent.ACTION_VIEW).apply {
                setDataAndType(uri, "application/vnd.android.package-archive")
                addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION or Intent.FLAG_ACTIVITY_NEW_TASK)
            }
            ctx.startActivity(intent)
            true
        } catch (e: Exception) {
            false
        }
    }

    fun openInstallPermissionSettings(ctx: Context) {
        try {
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
                val intent = Intent(Settings.ACTION_MANAGE_UNKNOWN_APP_SOURCES, Uri.parse("package:" + ctx.packageName))
                    .addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
                ctx.startActivity(intent)
            }
        } catch (e: Exception) { }
    }
}
