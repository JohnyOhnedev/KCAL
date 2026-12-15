package com.johnyohnedev.kcal

import android.content.Context
import org.json.JSONArray
import org.json.JSONObject
import java.text.SimpleDateFormat
import java.util.Calendar
import java.util.Locale
import kotlin.math.roundToInt

data class Food(
    val id: String,
    val name: String,
    val ml: String = "",
    val cat: String = "Lunch",
    val serving: String = "1 serving",
    val grams: Int = 0,
    val kcal: Int = 0,
    val p: Int = 0,
    val c: Int = 0,
    val f: Int = 0,
    val fibre: Int = 0,
    val sugar: Int = 0,
    val sodium: Int = 0,
    val tone: Int = 0,
    val custom: Boolean = false,
    val desc: String = ""
)

data class LogEntry(
    val date: String,
    val foodId: String,
    val name: String,
    val serving: String,
    val qty: Double,
    val meal: String,
    val kcal: Int,
    val p: Int,
    val c: Int,
    val f: Int,
    val fibre: Int,
    val sugar: Int,
    val sodium: Int
)

data class SleepRec(val bed: String, val wake: String, val quality: Int)

data class Totals(
    val kcal: Double = 0.0, val p: Double = 0.0, val c: Double = 0.0,
    val f: Double = 0.0, val fibre: Double = 0.0, val sugar: Double = 0.0, val sodium: Double = 0.0
)

fun totalsOf(list: List<LogEntry>): Totals = list.fold(Totals()) { a, l ->
    Totals(
        a.kcal + l.kcal * l.qty, a.p + l.p * l.qty, a.c + l.c * l.qty,
        a.f + l.f * l.qty, a.fibre + l.fibre * l.qty,
        a.sugar + l.sugar * l.qty, a.sodium + l.sodium * l.qty
    )
}

fun dateKey(offsetDays: Int = 0): String {
    val cal = Calendar.getInstance()
    cal.add(Calendar.DAY_OF_YEAR, offsetDays)
    return SimpleDateFormat("yyyy-MM-dd", Locale.US).format(cal.time)
}

fun todayKey(): String = dateKey(0)

/** Macro targets: the weight-based plan values after “Use recommended”, else the default calorie split. */
fun macroTargets(store: Store): Triple<Int, Int, Int> {
    val p = if (store.proteinGoal > 0) store.proteinGoal else (store.goal * 0.18 / 4).roundToInt()
    val c = if (store.carbGoal > 0) store.carbGoal else (store.goal * 0.50 / 4).roundToInt()
    val f = if (store.fatGoal > 0) store.fatGoal else (store.goal * 0.32 / 9).roundToInt()
    return Triple(p, c, f)
}

fun sleepMinutes(bed: String, wake: String): Int {
    fun mins(v: String): Int {
        val parts = v.split(":")
        return ((parts.getOrNull(0)?.toIntOrNull() ?: 0) * 60) + (parts.getOrNull(1)?.toIntOrNull() ?: 0)
    }
    var m = mins(wake) - mins(bed)
    if (m <= 0) m += 1440
    return m
}

class Store(context: Context) {
    private val prefs = context.getSharedPreferences("kcal_native", Context.MODE_PRIVATE)

    var name: String = prefs.getString("name", "") ?: ""
    var goal: Int = prefs.getInt("goal", 2000)
    var waterGoal: Int = prefs.getInt("waterGoal", 8)
    var glassMl: Int = prefs.getInt("glassMl", 250)
    var sleepGoalH: Int = prefs.getInt("sleepGoalH", 8)
    var theme: String = prefs.getString("theme", "Obsidian") ?: "Obsidian"
    var schemaVersion: Int = prefs.getInt("schemaVersion", 0)

    var bodySex: String = prefs.getString("bodySex", "male") ?: "male"
    var bodyAge: Int = prefs.getInt("bodyAge", 24)
    var bodyHeight: Int = prefs.getInt("bodyHeight", 175)
    var bodyWeight: Double = prefs.getFloat("bodyWeight", 70f).toDouble()
    var bodyTarget: Double = prefs.getFloat("bodyTarget", 70f).toDouble()
    var bodyActivity: Float = prefs.getFloat("bodyActivity", 1.55f)
    var bodyPace: Int = prefs.getInt("bodyPace", 500)
    var bodyGoal: String = prefs.getString("bodyGoal", "maintain") ?: "maintain"

    var fastStartMs: Long = prefs.getLong("fastStartMs", 0L)
    var fastGoalH: Int = prefs.getInt("fastGoalH", 16)
    var lastUpdateCheck: Long = prefs.getLong("lastUpdateCheck", 0L)
    var proteinGoal: Int = prefs.getInt("proteinGoal", 0)
    var carbGoal: Int = prefs.getInt("carbGoal", 0)
    var fatGoal: Int = prefs.getInt("fatGoal", 0)

    val favs: MutableSet<String> = mutableSetOf()
    val customFoods: MutableList<Food> = mutableListOf()
    val logs: MutableList<LogEntry> = mutableListOf()
    val water: MutableMap<String, Int> = mutableMapOf()
    val sleep: MutableMap<String, SleepRec> = mutableMapOf()
    val weights: MutableMap<String, Double> = mutableMapOf()
    /** each entry: Triple(hours, goalH, endMs) */
    val fastLog: MutableList<Triple<Double, Int, Long>> = mutableListOf()

    init {
        try {
            val favArr = JSONArray(prefs.getString("favs", "[]") ?: "[]")
            for (i in 0 until favArr.length()) favs.add(favArr.optString(i))
        } catch (e: Exception) { }
        try {
            val arr = JSONArray(prefs.getString("custom", "[]") ?: "[]")
            for (i in 0 until arr.length()) {
                val o = arr.getJSONObject(i)
                customFoods.add(foodFromJson(o, custom = true))
            }
        } catch (e: Exception) { }
        try {
            val arr = JSONArray(prefs.getString("logs", "[]") ?: "[]")
            for (i in 0 until arr.length()) {
                val o = arr.getJSONObject(i)
                logs.add(LogEntry(
                    o.optString("date"), o.optString("foodId"), o.optString("name"),
                    o.optString("serving"), o.optDouble("qty", 1.0), o.optString("meal", "Lunch"),
                    o.optInt("kcal"), o.optInt("p"), o.optInt("c"), o.optInt("f"),
                    o.optInt("fibre"), o.optInt("sugar"), o.optInt("sodium")
                ))
            }
        } catch (e: Exception) { }
        try {
            val o = JSONObject(prefs.getString("water", "{}") ?: "{}")
            o.keys().forEach { water[it] = o.optInt(it) }
        } catch (e: Exception) { }
        try {
            val o = JSONObject(prefs.getString("sleep", "{}") ?: "{}")
            o.keys().forEach {
                val s = o.optJSONObject(it)
                if (s != null) sleep[it] = SleepRec(s.optString("bed"), s.optString("wake"), s.optInt("q", 3))
            }
        } catch (e: Exception) { }
        try {
            val o = JSONObject(prefs.getString("weights", "{}") ?: "{}")
            o.keys().forEach { weights[it] = o.optDouble(it) }
        } catch (e: Exception) { }
        try {
            val arr = JSONArray(prefs.getString("fastLog", "[]") ?: "[]")
            for (i in 0 until arr.length()) {
                val o = arr.getJSONObject(i)
                fastLog.add(Triple(o.optDouble("h"), o.optInt("g", 16), o.optLong("end")))
            }
        } catch (e: Exception) { }

        // True-zero migration: v1 of the native app starts clean — only data
        // logged from today onward exists. (No seeded/demo history.)
        if (schemaVersion < 2) {
            logs.clear(); water.clear(); sleep.clear(); weights.clear()
            fastLog.clear(); customFoods.clear(); favs.clear(); fastStartMs = 0L
            schemaVersion = 2
            save()
        }
    }

    fun allFoods(): List<Food> = BUILT_IN_FOODS + customFoods

    fun logsOn(date: String): List<LogEntry> = logs.filter { it.date == date }

    /** Distinct foods eaten in the last two weeks, newest first — used for one-tap re-logging. */
    fun recentFoods(limit: Int = 10): List<Food> {
        val all = allFoods()
        val seen = LinkedHashMap<String, Food>()
        for (off in 0..13) {
            for (l in logsOn(dateKey(-off)).asReversed()) {
                if (seen.containsKey(l.foodId)) continue
                val f = all.find { it.id == l.foodId } ?: all.find { it.name == l.name }
                if (f != null) seen[l.foodId.ifBlank { l.name }] = f
                if (seen.size >= limit) break
            }
            if (seen.size >= limit) break
        }
        return seen.values.toList()
    }

    /**
     * Restore a backup written by [exportJson]. Merges instead of replacing:
     * entries that already exist (same day, food, quantity and meal) are skipped,
     * custom foods are matched by id. Returns a short human summary.
     */
    fun importJson(text: String): String {
        val root = JSONObject(text)
        if (!root.has("logs") && !root.has("custom")) throw IllegalArgumentException("Not a KCAL backup")

        val logsArr = root.optJSONArray("logs") ?: JSONArray()
        val seenKeys = logs.map { "${it.date}|${it.foodId}|${it.qty}|${it.meal}" }.toHashSet()
        var addedLogs = 0
        for (i in 0 until logsArr.length()) {
            val o = logsArr.optJSONObject(i) ?: continue
            val entry = LogEntry(
                o.optString("date"), o.optString("foodId"), o.optString("name"),
                o.optString("serving"), o.optDouble("qty", 1.0), o.optString("meal", "Lunch"),
                o.optInt("kcal"), o.optInt("p"), o.optInt("c"), o.optInt("f"),
                o.optInt("fibre"), o.optInt("sugar"), o.optInt("sodium")
            )
            if (entry.date.isBlank() || entry.name.isBlank()) continue
            val key = "${entry.date}|${entry.foodId}|${entry.qty}|${entry.meal}"
            if (!seenKeys.add(key)) continue
            logs.add(entry); addedLogs++
        }

        val customArr = root.optJSONArray("custom") ?: JSONArray()
        val knownIds = customFoods.map { it.id }.toHashSet()
        var addedFoods = 0
        for (i in 0 until customArr.length()) {
            val o = customArr.optJSONObject(i) ?: continue
            val f = foodFromJson(o, custom = true)
            if (f.id.isBlank() || f.name.isBlank() || !knownIds.add(f.id)) continue
            customFoods.add(f); addedFoods++
        }

        root.optInt("goal", goal).let { if (it in 800..6000) goal = it }
        root.optInt("waterGoal", waterGoal).let { if (it in 1..20) waterGoal = it }
        root.optInt("glassMl", glassMl).let { if (it in 100..1000) glassMl = it }
        root.optInt("proteinGoal", proteinGoal).let { if (it in 0..500) proteinGoal = it }
        root.optInt("carbGoal", carbGoal).let { if (it in 0..900) carbGoal = it }
        root.optInt("fatGoal", fatGoal).let { if (it in 0..400) fatGoal = it }

        save()
        return "Restored $addedLogs entr${if (addedLogs == 1) "y" else "ies"}" +
            (if (addedFoods > 0) " and $addedFoods custom food(s)" else "")
    }

    fun save() {
        val e = prefs.edit()
        e.putString("name", name)
        e.putInt("goal", goal)
        e.putInt("waterGoal", waterGoal)
        e.putInt("glassMl", glassMl)
        e.putInt("sleepGoalH", sleepGoalH)
        e.putString("theme", theme)
        e.putInt("schemaVersion", schemaVersion)
        e.putString("bodySex", bodySex)
        e.putInt("bodyAge", bodyAge)
        e.putInt("bodyHeight", bodyHeight)
        e.putFloat("bodyWeight", bodyWeight.toFloat())
        e.putFloat("bodyTarget", bodyTarget.toFloat())
        e.putFloat("bodyActivity", bodyActivity)
        e.putInt("bodyPace", bodyPace)
        e.putString("bodyGoal", bodyGoal)
        e.putLong("fastStartMs", fastStartMs)
        e.putInt("fastGoalH", fastGoalH)
        e.putLong("lastUpdateCheck", lastUpdateCheck)
        e.putInt("proteinGoal", proteinGoal)
        e.putInt("carbGoal", carbGoal)
        e.putInt("fatGoal", fatGoal)
        e.putString("favs", JSONArray(favs.toList()).toString())
        e.putString("custom", JSONArray(customFoods.map { foodToJson(it) }).toString())
        e.putString("logs", JSONArray(logs.map { logToJson(it) }).toString())
        e.putString("water", JSONObject(water as Map<*, *>).toString())
        val sleepObj = JSONObject()
        sleep.forEach { (k, v) -> sleepObj.put(k, JSONObject().put("bed", v.bed).put("wake", v.wake).put("q", v.quality)) }
        e.putString("sleep", sleepObj.toString())
        e.putString("weights", JSONObject(weights as Map<*, *>).toString())
        e.putString("fastLog", JSONArray(fastLog.map {
            JSONObject().put("h", it.first).put("g", it.second).put("end", it.third)
        }).toString())
        e.apply()
    }

    fun exportJson(): String {
        val o = JSONObject()
        o.put("app", "KCAL Native"); o.put("exportedAt", todayKey()); o.put("goal", goal)
        o.put("waterGoal", waterGoal); o.put("glassMl", glassMl)
        o.put("proteinGoal", proteinGoal); o.put("carbGoal", carbGoal); o.put("fatGoal", fatGoal)
        o.put("logs", JSONArray(logs.map { logToJson(it) }))
        o.put("custom", JSONArray(customFoods.map { foodToJson(it) }))
        return o.toString(2)
    }

    private fun foodToJson(f: Food): JSONObject = JSONObject()
        .put("id", f.id).put("name", f.name).put("ml", f.ml).put("cat", f.cat)
        .put("serving", f.serving).put("grams", f.grams).put("kcal", f.kcal)
        .put("p", f.p).put("c", f.c).put("f", f.f).put("fibre", f.fibre)
        .put("sugar", f.sugar).put("sodium", f.sodium).put("tone", f.tone)

    private fun foodFromJson(o: JSONObject, custom: Boolean): Food = Food(
        id = o.optString("id"), name = o.optString("name"), ml = o.optString("ml"),
        cat = o.optString("cat", "Lunch"), serving = o.optString("serving", "1 serving"),
        grams = o.optInt("grams"), kcal = o.optInt("kcal"), p = o.optInt("p"),
        c = o.optInt("c"), f = o.optInt("f"), fibre = o.optInt("fibre"),
        sugar = o.optInt("sugar"), sodium = o.optInt("sodium"), tone = o.optInt("tone"),
        custom = custom
    )

    private fun logToJson(l: LogEntry): JSONObject = JSONObject()
        .put("date", l.date).put("foodId", l.foodId).put("name", l.name)
        .put("serving", l.serving).put("qty", l.qty).put("meal", l.meal)
        .put("kcal", l.kcal).put("p", l.p).put("c", l.c).put("f", l.f)
        .put("fibre", l.fibre).put("sugar", l.sugar).put("sodium", l.sodium)
}
