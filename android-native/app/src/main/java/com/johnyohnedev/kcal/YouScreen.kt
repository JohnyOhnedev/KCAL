package com.johnyohnedev.kcal

import android.content.Intent
import android.net.Uri
import androidx.activity.compose.rememberLauncherForActivityResult
import androidx.activity.result.contract.ActivityResultContracts
import androidx.compose.animation.core.FastOutSlowInEasing
import androidx.compose.animation.core.tween
import androidx.compose.animation.fadeIn
import androidx.compose.animation.fadeOut
import androidx.compose.animation.togetherWith
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.horizontalScroll
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.verticalScroll
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.Refresh
import androidx.compose.material3.Icon
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableFloatStateOf
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.input.KeyboardType
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import kotlinx.coroutines.launch
import java.text.SimpleDateFormat
import java.util.Locale
import kotlin.math.max
import kotlin.math.roundToInt

data class Plan(
    val bmr: Int, val tdee: Int, val cut: Int, val bulk: Int, val target: Int,
    val protein: Int, val carb: Int, val fat: Int, val perKg: Double, val waterMl: Int, val glasses: Int,
    val targetW: Double, val weeklyRate: Double, val etaWeeks: Double?,
    val surplus: Int, val w: Double, val pace: Int
)

fun calcPlan(
    sex: String, age: Int, h: Int, w: Double, targetW: Double,
    activity: Float, pace: Int, goal: String, glassMl: Int
): Plan {
    val bmr = if (sex == "female") 10 * w + 6.25 * h - 5 * age - 161 else 10 * w + 6.25 * h - 5 * age + 5
    val tdee = bmr * activity
    val surplus = (pace * 0.6 / 10).roundToInt() * 10
    val floor = if (sex == "male") 1500 else 1200
    val cutRaw = tdee - pace
    val bulkRaw = tdee + surplus
    var target = when (goal) { "cut" -> cutRaw; "bulk" -> bulkRaw; else -> tdee }
    target = max(floor.toDouble(), target)
    val perKg = when (goal) { "cut" -> 2.2; "bulk" -> 1.8; else -> 1.6 }
    val rate = when (goal) { "cut" -> -(pace / 7700.0 * 7); "bulk" -> surplus / 7700.0 * 7; else -> 0.0 }
    val eta = if (rate != 0.0 && ((rate < 0 && targetW < w) || (rate > 0 && targetW > w)))
        kotlin.math.abs(w - targetW) / kotlin.math.abs(rate) else null
    val protein = (w * perKg).roundToInt()
    val fat = (target * 0.25 / 9).roundToInt()
    val carb = max(0.0, (target - protein * 4.0 - fat * 9.0) / 4.0).roundToInt()
    return Plan(
        bmr.roundToInt(), tdee.roundToInt(), max(floor, cutRaw.roundToInt()), bulkRaw.roundToInt(),
        target.roundToInt(), protein, carb, fat, perKg,
        (w * 35).roundToInt(), max(3, minOf(14, (w * 35 / glassMl).roundToInt())),
        targetW, (rate * 100).roundToInt() / 100.0, eta, surplus, w, pace
    )
}

@Composable
fun YouScreen(store: Store, updater: UpdateController, refresh: () -> Unit) {
    val ctx = LocalContext.current
    val importLauncher = rememberLauncherForActivityResult(ActivityResultContracts.OpenDocument()) { uri ->
        if (uri != null) {
            try {
                val text = ctx.contentResolver.openInputStream(uri)?.bufferedReader()?.use { it.readText() }
                if (text.isNullOrBlank()) throw IllegalArgumentException("Empty backup")
                val summary = store.importJson(text)
                refresh()
                toast(ctx, summary)
            } catch (e: Exception) {
                toast(ctx, "That file is not a KCAL backup")
            }
        }
    }
    fun shareToday() {
        val logs = store.logsOn(todayKey())
        val t = totalsOf(logs)
        val day = SimpleDateFormat("d MMM yyyy", Locale("en", "IN")).format(java.util.Date())
        val text = buildString {
            appendLine("KCAL · $day")
            appendLine("${fmt(t.kcal)} kcal · P ${fmt(t.p)}g · C ${fmt(t.c)}g · F ${fmt(t.f)}g")
            appendLine("Goal ${fmtI(store.goal)} kcal · Water ${store.water[todayKey()] ?: 0}/${store.waterGoal} glasses")
            if (logs.isNotEmpty()) {
                appendLine()
                logs.forEach { appendLine("• ${it.name} · ${fmt(it.kcal * it.qty)} kcal") }
            }
            appendLine()
            append("Tracked with KCAL — Kerala calorie tracker")
        }
        val intent = Intent(Intent.ACTION_SEND).apply {
            type = "text/plain"
            putExtra(Intent.EXTRA_SUBJECT, "KCAL summary · $day")
            putExtra(Intent.EXTRA_TEXT, text)
        }
        ctx.startActivity(Intent.createChooser(intent, "Share today's summary"))
    }
    var name by remember { mutableStateOf(store.name) }
    var goal by remember { mutableIntStateOf(store.goal) }
    var waterGoal by remember { mutableIntStateOf(store.waterGoal) }
    var glassMl by remember { mutableIntStateOf(store.glassMl) }
    var sleepGoal by remember { mutableIntStateOf(store.sleepGoalH) }

    var sex by remember { mutableStateOf(store.bodySex) }
    var ageText by remember { mutableStateOf(store.bodyAge.toString()) }
    var heightText by remember { mutableStateOf(store.bodyHeight.toString()) }
    var weightText by remember { mutableStateOf(store.bodyWeight.toString()) }
    var targetText by remember { mutableStateOf(store.bodyTarget.toString()) }
    var activity by remember { mutableFloatStateOf(store.bodyActivity) }
    var goalKind by remember { mutableStateOf(store.bodyGoal) }
    var pace by remember { mutableIntStateOf(store.bodyPace) }

    fun persistBody() {
        store.bodySex = sex
        store.bodyAge = ageText.toIntOrNull() ?: store.bodyAge
        store.bodyHeight = heightText.toIntOrNull() ?: store.bodyHeight
        store.bodyWeight = weightText.toDoubleOrNull() ?: store.bodyWeight
        store.bodyTarget = targetText.toDoubleOrNull() ?: store.bodyTarget
        store.bodyActivity = activity
        store.bodyPace = pace
        store.bodyGoal = goalKind
        store.save()
    }

    val plan = calcPlan(
        sex, ageText.toIntOrNull() ?: 24, heightText.toIntOrNull() ?: 175,
        weightText.toDoubleOrNull() ?: 70.0, targetText.toDoubleOrNull() ?: 70.0,
        activity, pace, goalKind, glassMl
    )

    Column(
        Modifier.fillMaxSize().verticalScroll(rememberScrollState())
            .padding(start = 18.dp, end = 18.dp, top = 10.dp, bottom = 176.dp),
        verticalArrangement = Arrangement.spacedBy(14.dp)
    ) {
        Column(verticalArrangement = Arrangement.spacedBy(3.dp)) {
            Text("പ്രൊഫൈൽ", color = Turmeric, fontSize = 11.sp, fontWeight = FontWeight.ExtraBold, letterSpacing = 1.2.sp)
            Text("You", style = MaterialTheme.typography.headlineLarge, color = Cream)
            Text("Your data never leaves this phone.", style = MaterialTheme.typography.bodySmall, color = Muted)
        }

        // ── Profile & goals ─────────────────────────────────────
        SectionCard(index = 0) {
            Eyebrow("Profile & goals")
            KcalField(name, { name = it; store.name = it; store.save() }, label = "Your name", modifier = Modifier.fillMaxWidth())
            StepperRow("Daily goal", "kcal / day", fmtI(goal),
                { goal = max(1200, goal - 100); store.goal = goal; store.proteinGoal = 0; store.carbGoal = 0; store.fatGoal = 0; store.save(); refresh() },
                { goal = minOf(3500, goal + 100); store.goal = goal; store.proteinGoal = 0; store.carbGoal = 0; store.fatGoal = 0; store.save(); refresh() },
                accent = Turmeric)
            StepperRow("Water goal", "glasses / day", "$waterGoal",
                { waterGoal = max(3, waterGoal - 1); store.waterGoal = waterGoal; store.save(); refresh() },
                { waterGoal = minOf(14, waterGoal + 1); store.waterGoal = waterGoal; store.save(); refresh() },
                accent = Water)
            StepperRow("Water glass size", "ml per glass", "$glassMl",
                { glassMl = max(150, glassMl - 50); store.glassMl = glassMl; store.save(); refresh() },
                { glassMl = minOf(400, glassMl + 50); store.glassMl = glassMl; store.save(); refresh() },
                accent = Water)
            StepperRow("Sleep goal", "hours / night", "$sleepGoal",
                { sleepGoal = max(5, sleepGoal - 1); store.sleepGoalH = sleepGoal; store.save(); refresh() },
                { sleepGoal = minOf(11, sleepGoal + 1); store.sleepGoalH = sleepGoal; store.save(); refresh() },
                accent = Leaf)
        }

        // ── Planner ─────────────────────────────────────────────
        SectionCard(index = 1) {
            Column {
                Text("Your body, your calories", style = MaterialTheme.typography.titleMedium, color = Cream)
                Text("Mifflin-St Jeor · BMR & TDEE calculator", style = MaterialTheme.typography.bodySmall, color = Muted)
            }
            Row(horizontalArrangement = Arrangement.spacedBy(8.dp), verticalAlignment = Alignment.CenterVertically) {
                Eyebrow("Sex")
                PillChip("Male", selected = sex == "male", onClick = { sex = "male"; persistBody() })
                PillChip("Female", selected = sex == "female", onClick = { sex = "female"; persistBody() })
            }
            Row(horizontalArrangement = Arrangement.spacedBy(10.dp)) {
                KcalField(ageText, { ageText = it; persistBody() }, label = "Age", modifier = Modifier.weight(1f), keyboardType = KeyboardType.Number)
                KcalField(heightText, { heightText = it; persistBody() }, label = "Height (cm)", modifier = Modifier.weight(1f), keyboardType = KeyboardType.Number)
            }
            Row(horizontalArrangement = Arrangement.spacedBy(10.dp)) {
                KcalField(weightText, { weightText = it; persistBody() }, label = "Weight (kg)", modifier = Modifier.weight(1f), keyboardType = KeyboardType.Decimal)
                KcalField(targetText, { targetText = it; persistBody() }, label = "Target weight (kg)", modifier = Modifier.weight(1f), keyboardType = KeyboardType.Decimal)
            }
            Eyebrow("Activity")
            Row(Modifier.fillMaxWidth().horizontalScroll(rememberScrollState()), horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                listOf(1.2f to "Sedentary", 1.375f to "Light", 1.55f to "Moderate", 1.725f to "Active", 1.9f to "Athlete").forEach { (mult, label) ->
                    PillChip(label, selected = activity == mult, onClick = { activity = mult; persistBody() }, accent = Leaf)
                }
            }
            Eyebrow("Goal")
            Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                listOf("cut" to "Cut ↓", "maintain" to "Maintain", "bulk" to "Bulk ↑").forEach { (g, label) ->
                    PillChip(label, selected = goalKind == g, onClick = { goalKind = g; persistBody() }, accent = Turmeric)
                }
            }
            Eyebrow("Pace")
            Row(Modifier.fillMaxWidth().horizontalScroll(rememberScrollState()), horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                listOf(250 to "Gentle · 250", 500 to "Standard · 500", 750 to "Aggressive · 750").forEach { (pce, label) ->
                    PillChip(label, selected = pace == pce, onClick = { pace = pce; persistBody() }, accent = Clay)
                }
            }
            val tiles = listOf(
                "BMR · resting" to fmtI(plan.bmr),
                "Maintenance" to fmtI(plan.tdee),
                "Your target" to fmtI(plan.target),
                "Protein / day" to "${plan.protein} g",
                "Carbs / day" to "${plan.carb} g",
                "Fat / day" to "${plan.fat} g",
                "To cut" to "${fmtI(plan.cut)} kcal",
                "To bulk" to "${fmtI(plan.bulk)} kcal"
            )
            StatTileRow(tiles, 3) { idx ->
                when (idx) {
                    0 -> Turmeric
                    1 -> Cream
                    2 -> Leaf
                    3 -> Leaf
                    4 -> Turmeric
                    5 -> Clay
                    6 -> Clay
                    else -> Water
                }
            }
            Box(
                Modifier.fillMaxWidth().clip(RoundedCornerShape(16.dp))
                    .background(Water.copy(alpha = 0.10f))
                    .border(1.dp, Water.copy(alpha = 0.20f), RoundedCornerShape(16.dp))
                    .padding(horizontal = 12.dp, vertical = 11.dp)
            ) {
                Column(Modifier.fillMaxWidth(), horizontalAlignment = Alignment.CenterHorizontally) {
                    Text("${"%.2f".format(plan.waterMl / 1000.0)} L · ${plan.glasses} glasses", fontWeight = FontWeight.ExtraBold, fontSize = 16.sp, color = Water)
                    Spacer(Modifier.height(2.dp))
                    Text("RECOMMENDED WATER / DAY · 35 ML PER KG", fontSize = 9.sp, fontWeight = FontWeight.Bold, color = Muted, letterSpacing = 0.6.sp)
                }
            }
            Text(
                "To cut: eat ${fmtI(plan.tdee)} − ${fmtI(plan.pace)} = ${fmtI(plan.cut)} kcal/day ≈ −${"%.2f".format(plan.pace / 7700.0 * 7)} kg/week. " +
                    "To bulk: ${fmtI(plan.tdee)} + ${fmtI(plan.surplus)} = ${fmtI(plan.bulk)} kcal/day ≈ +${"%.2f".format(plan.surplus / 7700.0 * 7)} kg/week. " +
                    "Water for ${plan.w} kg: ${plan.waterMl} ml/day ≈ ${plan.glasses} glasses. " +
                    (plan.etaWeeks?.let { weeks ->
                        "Goal ${plan.targetW} kg: ~${weeks.roundToInt()} weeks at ${plan.weeklyRate} kg/week → around " +
                            SimpleDateFormat("d MMM yyyy", Locale("en", "IN")).format(java.util.Date(System.currentTimeMillis() + (weeks * 7 * 86400000).toLong())) + "."
                    } ?: "Set a target weight ${if (goalKind == "bulk") "above" else "below"} current weight to see your ETA."),
                style = MaterialTheme.typography.bodySmall, color = Muted, lineHeight = 17.sp
            )
            val hM = (heightText.toDoubleOrNull() ?: 175.0) / 100.0
            val wKg = weightText.toDoubleOrNull() ?: 70.0
            val bmi = if (hM > 0) wKg / (hM * hM) else 0.0
            if (bmi > 0) {
                val bmiLabel = when {
                    bmi < 18.5 -> "underweight"
                    bmi < 25 -> "healthy"
                    bmi < 30 -> "overweight"
                    else -> "obese"
                }
                Text(
                    "BMI ${"%.1f".format(bmi)} · $bmiLabel · healthy weight range " +
                        "${"%.1f".format(18.5 * hM * hM)}–${"%.1f".format(24.9 * hM * hM)} kg",
                    style = MaterialTheme.typography.bodySmall, color = Muted
                )
            }
            Row(horizontalArrangement = Arrangement.spacedBy(10.dp)) {
                PrimaryPill("Use recommended", onClick = {
                    store.goal = plan.target; store.waterGoal = plan.glasses
                    store.proteinGoal = plan.protein; store.carbGoal = plan.carb; store.fatGoal = plan.fat
                    goal = plan.target; waterGoal = plan.glasses
                    persistBody(); refresh()
                    toast(ctx, "Goal: ${fmtI(plan.target)} kcal · P ${plan.protein}g · C ${plan.carb}g · F ${plan.fat}g")
                }, modifier = Modifier.weight(1f), bg = Cream, fg = Ink, fontSize = 13)
                GhostPill("Save weight", onClick = {
                    val wv = weightText.toDoubleOrNull()
                    if (wv != null && wv > 0) {
                        store.weights[todayKey()] = wv; store.bodyWeight = wv; store.save(); refresh()
                        toast(ctx, "Weight logged: $wv kg")
                    }
                }, modifier = Modifier.weight(1f), fontSize = 13)
            }
        }

        // ── About ───────────────────────────────────────────────
        SectionCard(index = 2) {
            Column(verticalArrangement = Arrangement.spacedBy(4.dp)) {
                Text("Why KCAL exists", style = MaterialTheme.typography.titleMedium, color = Cream)
                Text("Most calorie apps don't know what kozhukatta is, and charge you to find out. KCAL was built the other way: food first, honest values, and free — forever. No accounts, no paywalls.",
                    style = MaterialTheme.typography.bodyMedium, color = Muted, lineHeight = 20.sp)
            }
            Text("Accuracy note: no app can know your exact calories — home cooking varies by oil and portion, easily ±15%. Weigh food in grams for the closest tracking.",
                style = MaterialTheme.typography.bodySmall, color = Dim, lineHeight = 17.sp)
        }

        Row(horizontalArrangement = Arrangement.spacedBy(10.dp)) {
            GhostPill("Export my data", onClick = {
                val intent = Intent(Intent.ACTION_SEND).apply {
                    type = "text/plain"
                    putExtra(Intent.EXTRA_SUBJECT, "KCAL backup")
                    putExtra(Intent.EXTRA_TEXT, store.exportJson())
                }
                ctx.startActivity(Intent.createChooser(intent, "Export KCAL data"))
            }, modifier = Modifier.weight(1f), fontSize = 13)
            GhostPill("Import backup", onClick = { importLauncher.launch(arrayOf("*/*")) },
                modifier = Modifier.weight(1f), fontSize = 13)
        }
        Row(horizontalArrangement = Arrangement.spacedBy(10.dp)) {
            GhostPill("Share today", onClick = { shareToday() }, modifier = Modifier.weight(1f), fontSize = 13)
            GhostPill("Reset today", onClick = {
                store.logs.removeAll { it.date == todayKey() }
                store.water.remove(todayKey()); store.save(); refresh()
                toast(ctx, "Today cleared — fresh start")
            }, modifier = Modifier.weight(1f), fontSize = 13, tint = Clay)
        }
        // ── Appearance ──────────────────────────────────────────
        SectionCard(index = 3) {
            Row(Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.SpaceBetween, verticalAlignment = Alignment.CenterVertically) {
                Column(Modifier.weight(1f)) {
                    Text("Appearance", style = MaterialTheme.typography.titleMedium, color = Cream)
                    Text("Four dark moods and a warm daylight theme", style = MaterialTheme.typography.bodySmall, color = Muted)
                }
                Text(ActivePalette.name, color = Turmeric, fontSize = 12.sp, fontWeight = FontWeight.Bold)
            }
            Row(Modifier.fillMaxWidth().horizontalScroll(rememberScrollState()), horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                KcalThemes.forEach { palette ->
                    ThemeChip(palette, selected = ActivePalette.name == palette.name) {
                        store.theme = palette.name
                        store.save()
                        ActivePalette = palette
                        refresh()
                        toast(ctx, "${palette.name} theme")
                    }
                }
            }
        }

        UpdatesCard(store, updater)

        Text("സ്വന്തം വീടിന്റെ ഭക്ഷണം · Food from your own home",
            Modifier.fillMaxWidth().padding(top = 2.dp), style = MaterialTheme.typography.bodySmall,
            color = Dim, textAlign = TextAlign.Center)
    }
}

@Composable
private fun UpdatesCard(store: Store, updater: UpdateController) {
    val ctx = LocalContext.current
    val scope = rememberCoroutineScope()

    val statusText = when (updater.status) {
        UpdateStatus.IDLE -> if (store.lastUpdateCheck > 0)
            "KCAL v$APP_VERSION · checked " + SimpleDateFormat("d MMM, HH:mm", Locale("en", "IN")).format(java.util.Date(store.lastUpdateCheck))
        else "KCAL v$APP_VERSION · not checked yet"
        UpdateStatus.CHECKING -> "Checking GitHub for a newer build…"
        UpdateStatus.UP_TO_DATE -> "KCAL v$APP_VERSION · you're on the latest version"
        UpdateStatus.AVAILABLE -> "KCAL v$APP_VERSION · v${updater.info?.version} is available"
        UpdateStatus.DOWNLOADING -> "Downloading KCAL v${updater.info?.version}…"
        UpdateStatus.READY -> "KCAL v${updater.info?.version} downloaded · ready to install"
        UpdateStatus.NEED_PERMISSION -> "Allow installs from KCAL, then tap Install again"
        UpdateStatus.ERROR -> "KCAL v$APP_VERSION · update check failed"
    }

    SectionCard(index = 4) {
        Row(Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.SpaceBetween, verticalAlignment = Alignment.CenterVertically) {
            Column(Modifier.weight(1f)) {
                Text("App updates", style = MaterialTheme.typography.titleMedium, color = Cream)
                androidx.compose.animation.Crossfade(
                    targetState = statusText,
                    animationSpec = tween(220),
                    label = "updateStatus"
                ) { line ->
                    Text(line, style = MaterialTheme.typography.bodySmall, color = Muted)
                }
            }
            Box(
                Modifier.size(44.dp).clip(CircleShape).background(Turmeric.copy(alpha = 0.14f))
                    .border(1.dp, Turmeric.copy(alpha = 0.22f), CircleShape),
                contentAlignment = Alignment.Center
            ) {
                Icon(Icons.Filled.Refresh, contentDescription = null, tint = Turmeric, modifier = Modifier.size(20.dp))
            }
        }
        androidx.compose.animation.AnimatedContent(
            targetState = updater.status,
            transitionSpec = {
                androidx.compose.animation.fadeIn(tween(220)) togetherWith androidx.compose.animation.fadeOut(tween(140))
            },
            label = "updateBody"
        ) { st ->
            Column(verticalArrangement = Arrangement.spacedBy(11.dp)) {
                when (st) {
                    UpdateStatus.DOWNLOADING -> {
                        KcalProgressBar(updater.progress, Turmeric)
                        Row(Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.SpaceBetween) {
                            Text("${(updater.progress * 100).roundToInt()}%", style = MaterialTheme.typography.bodySmall, color = Turmeric, fontWeight = FontWeight.Bold)
                            Text("${mb(updater.downloadedBytes)} / ${mb(if (updater.totalBytes > 0) updater.totalBytes else updater.info?.sizeBytes ?: 0L)} MB",
                                style = MaterialTheme.typography.bodySmall, color = Muted)
                        }
                    }
                    UpdateStatus.AVAILABLE -> updater.info?.let { info ->
                        Text(if (info.notes.isNotBlank()) info.notes.take(240) else "A newer version is ready to download and install.",
                            style = MaterialTheme.typography.bodySmall, color = Muted, lineHeight = 17.sp)
                    }
                    UpdateStatus.ERROR -> Text(updater.errorMessage, style = MaterialTheme.typography.bodySmall, color = Clay)
                    UpdateStatus.NEED_PERMISSION -> Text("Android asked you to allow installs from KCAL. Come back to this screen and tap Install again.",
                        style = MaterialTheme.typography.bodySmall, color = Clay)
                    UpdateStatus.READY -> Text("Verified download from GitHub. Tap Install — Android will ask you to confirm the update.",
                        style = MaterialTheme.typography.bodySmall, color = Muted)
                    UpdateStatus.UP_TO_DATE -> Text("You're on the latest version. New builds show up here automatically — no browser, no manual APK.",
                        style = MaterialTheme.typography.bodySmall, color = Muted)
                    else -> Text("KCAL checks its release channel automatically and installs updates right here — no browser, no manual APK download.",
                        style = MaterialTheme.typography.bodySmall, color = Muted)
                }
            }
        }
        Row(horizontalArrangement = Arrangement.spacedBy(10.dp)) {
            when (updater.status) {
                UpdateStatus.AVAILABLE -> PrimaryPill(
                    text = "Update to v${updater.info?.version}",
                    icon = Icons.Filled.Refresh,
                    onClick = {
                        val info = updater.info ?: return@PrimaryPill
                        scope.launch {
                            val ok = updater.download(info) { _, _, _ -> }
                            if (ok) {
                                val launched = updater.install()
                                toast(ctx, if (launched) "Starting installer…" else "Allow installs from KCAL, then tap Install again")
                            } else {
                                toast(ctx, updater.errorMessage)
                            }
                        }
                    },
                    modifier = Modifier.weight(1f), bg = Turmeric, fg = Ink, fontSize = 13
                )
                UpdateStatus.DOWNLOADING -> GhostPill("Downloading…", onClick = {}, enabled = false, modifier = Modifier.weight(1f), fontSize = 13)
                UpdateStatus.READY, UpdateStatus.NEED_PERMISSION -> PrimaryPill(
                    text = "Install update",
                    onClick = {
                        if (!updater.installAfterPermission()) {
                            updater.install()
                            toast(ctx, "Allow installs from KCAL, then tap Install again")
                        }
                    },
                    modifier = Modifier.weight(1f), bg = Turmeric, fg = Ink, fontSize = 13
                )
                else -> GhostPill(
                    text = if (updater.status == UpdateStatus.CHECKING) "Checking…" else "Check for updates",
                    icon = Icons.Filled.Refresh,
                    onClick = {
                        scope.launch {
                            val has = updater.check(APP_VERSION)
                            store.lastUpdateCheck = updater.lastChecked
                            store.save()
                            when {
                                has -> toast(ctx, "Update available: v${updater.info?.version}")
                                updater.status == UpdateStatus.UP_TO_DATE -> toast(ctx, "You're on the latest version")
                                updater.status == UpdateStatus.ERROR -> toast(ctx, updater.errorMessage)
                            }
                        }
                    },
                    enabled = updater.status != UpdateStatus.CHECKING,
                    modifier = Modifier.weight(1f), fontSize = 13
                )
            }
            if (updater.status == UpdateStatus.ERROR) {
                GhostPill("Releases page", onClick = {
                    try { ctx.startActivity(Intent(Intent.ACTION_VIEW, Uri.parse(Updater.RELEASES_PAGE))) } catch (e: Exception) { }
                }, modifier = Modifier.weight(1f), fontSize = 13)
            }
        }
    }
}
