package com.johnyohnedev.kcal

import androidx.compose.animation.core.animateFloatAsState
import androidx.compose.animation.core.spring
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxHeight
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.verticalScroll
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.TransformOrigin
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import java.util.Calendar
import kotlin.math.max
import kotlin.math.roundToInt

@Composable
fun ProgressScreen(store: Store, version: Int = 0) {
    val totals7 = remember(version) { (6 downTo 0).map { off -> totalsOf(store.logsOn(dateKey(-off))).kcal.roundToInt() } }
    val maxV = max(store.goal * 1.15f, totals7.maxOrNull()?.toFloat() ?: 1f)
    val avg = if (totals7.isNotEmpty()) totals7.average() else 0.0
    val loggedDays = totals7.count { it > 0 }
    var weightText by remember { mutableStateOf(store.bodyWeight.toString()) }
    val ctx = LocalContext.current

    Column(
        Modifier.fillMaxSize().verticalScroll(rememberScrollState())
            .padding(start = 18.dp, end = 18.dp, top = 10.dp, bottom = 176.dp),
        verticalArrangement = Arrangement.spacedBy(14.dp)
    ) {
        Column(verticalArrangement = Arrangement.spacedBy(3.dp)) {
            Text("പുരോഗതി", color = Turmeric, fontSize = 11.sp, fontWeight = FontWeight.ExtraBold, letterSpacing = 1.2.sp)
            Text("Progress", style = MaterialTheme.typography.headlineLarge, color = Cream)
            Text("Gentle patterns, not guilt trips.", style = MaterialTheme.typography.bodySmall, color = Muted)
        }

        // ── Weekly calories ─────────────────────────────────────
        SectionCard(index = 1) {
            Row(Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.SpaceBetween, verticalAlignment = Alignment.CenterVertically) {
                Column {
                    Text("Last 7 days", style = MaterialTheme.typography.titleMedium, color = Cream)
                    Text("Calories logged per day", style = MaterialTheme.typography.bodySmall, color = Muted)
                }
                Box(
                    Modifier.clip(CircleShape).background(Turmeric.copy(alpha = 0.14f))
                        .padding(horizontal = 11.dp, vertical = 6.dp)
                ) {
                    Text("avg ${fmt(avg)}", color = Turmeric, fontSize = 12.sp, fontWeight = FontWeight.Bold)
                }
            }
            Row(
                Modifier.height(172.dp).fillMaxWidth(),
                horizontalArrangement = Arrangement.spacedBy(6.dp),
                verticalAlignment = Alignment.Bottom
            ) {
                totals7.forEachIndexed { i, v ->
                    val off = 6 - i
                    val color = if (off == 0) Turmeric else if (v > store.goal) Clay else Leaf
                    val animFrac by animateFloatAsState(
                        if (maxV > 0f) (v / maxV).coerceIn(0f, 1f) else 0f,
                        spring(dampingRatio = 0.78f, stiffness = 220f), label = "kcalBar"
                    )
                    val cal = Calendar.getInstance().apply { add(Calendar.DAY_OF_YEAR, -off) }
                    Column(
                        Modifier.weight(1f).fillMaxHeight(),
                        horizontalAlignment = Alignment.CenterHorizontally,
                        verticalArrangement = Arrangement.Bottom
                    ) {
                        if (v > 0) {
                            Text(if (v >= 1000) "%.1fk".format(v / 1000f) else "$v", fontSize = 9.5.sp,
                                color = Muted, fontWeight = FontWeight.Bold, maxLines = 1)
                            Spacer(Modifier.height(4.dp))
                        }
                        // Fixed-height bar scaled from its base in the draw phase —
                        // animating height would relayout on every frame.
                        Box(
                            Modifier.width(24.dp).height(122.dp)
                                .graphicsLayer {
                                    scaleY = animFrac.coerceAtLeast(0.055f)
                                    transformOrigin = TransformOrigin(0.5f, 1f)
                                    alpha = if (v > 0) 1f else 0f
                                }
                                .clip(RoundedCornerShape(topStart = 12.dp, topEnd = 12.dp, bottomStart = 4.dp, bottomEnd = 4.dp))
                                .background(Brush.verticalGradient(listOf(color, color.copy(alpha = 0.5f))))
                        )
                        Spacer(Modifier.height(7.dp))
                        Text("SMTWTFS"[cal.get(Calendar.DAY_OF_WEEK) - 1].toString(), fontSize = 10.5.sp,
                            color = if (off == 0) Turmeric else Muted, fontWeight = FontWeight.Bold)
                    }
                }
            }
            val pDays = (6 downTo 0).map { totalsOf(store.logsOn(dateKey(-it))) }.filter { it.kcal > 0 }
            Text(
                if (loggedDays > 0) {
                    val diff = (avg - store.goal).roundToInt()
                    "$loggedDays of 7 days logged · averaging ${fmt(avg)} kcal (${fmt(kotlin.math.abs(diff.toDouble()))} ${if (diff < 0) "under" else "over"} goal)" +
                        " · highest day ${fmt((totals7.maxOrNull() ?: 0).toDouble())} kcal" +
                        if (pDays.isNotEmpty()) " · protein ≈ ${fmt(pDays.map { it.p }.average())} g/day on logged days." else "."
                } else "Log a few days and your weekly pattern will show up here.",
                style = MaterialTheme.typography.bodySmall, color = Muted, lineHeight = 17.sp
            )
        }

        // ── Weight ──────────────────────────────────────────────
        SectionCard(index = 2) {
            val entries = store.weights.entries.sortedBy { it.key }.takeLast(7)
            Row(Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.SpaceBetween, verticalAlignment = Alignment.CenterVertically) {
                Text("Weight", style = MaterialTheme.typography.titleMedium, color = Cream)
                if (entries.isNotEmpty()) {
                    Text("${entries.last().value} kg", color = Water, fontSize = 15.sp, fontWeight = FontWeight.ExtraBold)
                }
            }
            if (entries.isEmpty()) {
                Text("Log today's weight below to start the trend.", style = MaterialTheme.typography.bodySmall, color = Muted)
            } else {
                val vals = entries.map { it.value }
                val mn = vals.min()
                val mx = vals.max()
                val range = mx - mn
                Row(Modifier.height(92.dp).fillMaxWidth(), horizontalArrangement = Arrangement.spacedBy(8.dp), verticalAlignment = Alignment.Bottom) {
                    entries.forEach { (_, v) ->
                        val frac = if (range > 0) 0.3f + ((v - mn) / range * 0.7).toFloat() else 0.62f
                        val animFrac by animateFloatAsState(frac, spring(dampingRatio = 0.78f, stiffness = 220f), label = "wBar")
                        Box(
                            Modifier.weight(1f).height(92.dp)
                                .graphicsLayer { scaleY = animFrac; transformOrigin = TransformOrigin(0.5f, 1f) }
                                .clip(RoundedCornerShape(topStart = 9.dp, topEnd = 9.dp, bottomStart = 4.dp, bottomEnd = 4.dp))
                                .background(Brush.verticalGradient(listOf(Water, Water.copy(alpha = 0.45f))))
                        )
                    }
                }
                val diff = kotlin.math.round((vals.last() - vals.first()) * 10) / 10.0
                Text("${entries.size} weigh-in(s) · ${if (diff > 0) "+" else ""}$diff kg since first log.",
                    style = MaterialTheme.typography.bodySmall, color = Muted)
            }
            Row(horizontalArrangement = Arrangement.spacedBy(10.dp), verticalAlignment = Alignment.CenterVertically) {
                KcalField(
                    value = weightText,
                    onValueChange = { weightText = it },
                    label = "Weight (kg)",
                    modifier = Modifier.weight(1f),
                    keyboardType = androidx.compose.ui.text.input.KeyboardType.Decimal
                )
                PrimaryPill("Log", onClick = {
                    val wv = weightText.toDoubleOrNull()
                    if (wv != null && wv > 0) {
                        store.weights[todayKey()] = wv; store.bodyWeight = wv; store.save()
                        toast(ctx, "Weight logged: $wv kg")
                    }
                }, bg = Water, fg = Color(0xFF04171D), height = 54)
            }
        }

        // ── Sleep ───────────────────────────────────────────────
        SectionCard(index = 3) {
            val sleep7 = (6 downTo 0).map { off ->
                val s = store.sleep[dateKey(-off)]
                if (s == null) 0.0 else sleepMinutes(s.bed, s.wake) / 60.0
            }
            val loggedSleep = sleep7.filter { it > 0 }
            Row(Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.SpaceBetween, verticalAlignment = Alignment.CenterVertically) {
                Column {
                    Text("Sleep · last 7 nights", style = MaterialTheme.typography.titleMedium, color = Cream)
                    if (loggedSleep.isNotEmpty())
                        Text("avg ${"%.1f".format(loggedSleep.average())}h / night · goal ${store.sleepGoalH}h",
                            style = MaterialTheme.typography.bodySmall, color = Muted)
                }
            }
            if (loggedSleep.isEmpty()) {
                Text("Log last night from the Today tab to start your rhythm.",
                    style = MaterialTheme.typography.bodySmall, color = Muted)
            } else {
                Row(Modifier.height(112.dp).fillMaxWidth(), horizontalArrangement = Arrangement.spacedBy(8.dp), verticalAlignment = Alignment.Bottom) {
                    sleep7.forEach { h ->
                        val animFrac by animateFloatAsState(
                            if (h > 0) (h / 10).toFloat().coerceIn(0.07f, 1f) else 0f,
                            spring(dampingRatio = 0.78f, stiffness = 220f), label = "sleepBar"
                        )
                        val c = if (h > 0 && h < store.sleepGoalH - 1) Clay else Water
                        Box(
                            Modifier.weight(1f).height(112.dp)
                                .graphicsLayer { scaleY = animFrac; transformOrigin = TransformOrigin(0.5f, 1f) }
                                .clip(RoundedCornerShape(topStart = 12.dp, topEnd = 12.dp, bottomStart = 4.dp, bottomEnd = 4.dp))
                                .background(Brush.verticalGradient(listOf(c, c.copy(alpha = 0.45f))))
                        )
                    }
                }
                Text("${loggedSleep.size} of 7 nights logged · Best ${"%.1f".format(loggedSleep.max())}h · Goal ${store.sleepGoalH}h",
                    style = MaterialTheme.typography.bodySmall, color = Muted)
            }
        }

        // ── Today balance ───────────────────────────────────────
        SectionCard(index = 4) {
            val t = totalsOf(store.logsOn(todayKey()))
            Text("Today's balance", style = MaterialTheme.typography.titleMedium, color = Cream)
            if (t.kcal <= 0.0) {
                Text("Nothing logged yet today — your protein, fibre, sugar and sodium balance will appear here as you eat.",
                    style = MaterialTheme.typography.bodySmall, color = Muted)
            } else {
                Box(
                    Modifier.clip(CircleShape).background(Turmeric.copy(alpha = 0.12f))
                        .padding(horizontal = 11.dp, vertical = 6.dp)
                ) {
                    Text("${fmt(t.kcal)} kcal today · ${fmt(t.sodium)} mg sodium", style = MaterialTheme.typography.bodySmall, color = Turmeric, fontWeight = FontWeight.Bold)
                }
                MacroBar("Protein", t.p, (store.goal * 0.18 / 4).roundToInt(), "g", Leaf)
                MacroBar("Carbs", t.c, (store.goal * 0.5 / 4).roundToInt(), "g", Turmeric)
                MacroBar("Fat", t.f, (store.goal * 0.32 / 9).roundToInt(), "g", Clay)
                MacroBar("Fibre", t.fibre, 28, "g", Color(0xFF63B7C9))
                MacroBar("Sugar", t.sugar, 50, "g", Color(0xFFE0708A))
            }
        }

        AchievementsCard(store)
    }
}

@Composable
private fun AchievementsCard(store: Store) {
    val streak = streakDays(store)
    val dayLogs = store.logs.groupBy { it.date }.values.toList()
    val allDays = dayLogs
    val totalItems = store.logs.size
    val loggedDays = dayLogs.size
    val proteinGoal = (store.goal * 0.18 / 4).roundToInt()
    val proteinDays = dayLogs.count { totalsOf(it).p >= proteinGoal }
    val hydrationDays = store.water.values.count { it >= store.waterGoal }
    val sleepDays = store.sleep.values.count { sleepMinutes(it.bed, it.wake) >= store.sleepGoalH * 60 }
    val fullFasts = store.fastLog.count { it.first >= it.second }
    val longFast = store.fastLog.any { it.first >= 18.0 }
    val breakfastDays = dayLogs.count { day -> day.any { it.meal == "Breakfast" } }
    val weightsCount = store.weights.size
    var within = 0
    for (off in 6 downTo 0) {
        val v = totalsOf(store.logsOn(dateKey(-off))).kcal
        if (v > 0 && v <= store.goal * 1.08) within++
    }
    val catById = store.allFoods().associate { it.id to it.cat }
    val distinctFoods = store.logs.map { it.foodId }.distinct().size
    val catsTried = store.logs.mapNotNull { catById[it.foodId] }.distinct().size
    val fruitDays = allDays.count { day -> day.any { catById[it.foodId] == "Fruits" } }
    val dayTotals = dayLogs.map { totalsOf(it) }
    val balancedDays = dayTotals.count { it.kcal > 0 && it.kcal <= store.goal * 1.08 }
    val fibreDay = dayTotals.any { it.fibre >= 25 }
    val sugarSmartDay = dayTotals.any { it.kcal >= 800 && it.sugar <= 25 }
    val marathonSleeper = store.sleep.values.any { sleepMinutes(it.bed, it.wake) >= 540 }
    val deepSleeper = store.sleep.values.any { it.quality >= 4 }
    val warrior24 = store.fastLog.any { it.first >= 24.0 }
    val defs = listOf(
        arrayOf("✦", "First Steps", "Log your first food", totalItems >= 1),
        arrayOf("●", "3-Day Streak", "Log 3 days in a row", streak >= 3),
        arrayOf("◆", "7-Day Streak", "A full week logged", streak >= 7),
        arrayOf("▲", "Protein Day", "Hit your protein target", proteinDays >= 1),
        arrayOf("⬢", "Balanced Week", "4 of 7 days in goal", within >= 4),
        arrayOf("◉", "Hydration Hero", "Hit your water goal", hydrationDays >= 1),
        arrayOf("☾", "Sound Sleeper", "Sleep your goal hours", sleepDays >= 1),
        arrayOf("◎", "Fast Finisher", "Complete a full fast", fullFasts >= 1),
        arrayOf("✚", "Recipe Creator", "Add your own food", store.customFoods.isNotEmpty()),
        arrayOf("⬣", "Trend Spotter", "Log your weight", weightsCount >= 1),
        arrayOf("✚", "50 Items Logged", "50 foods tracked", totalItems >= 50),
        arrayOf("★", "Century Club", "100 foods tracked", totalItems >= 100),
        arrayOf("☀", "Early Riser", "Breakfast on 5 days", breakfastDays >= 5),
        arrayOf("♥", "Water Week", "Water goal on 3 days", hydrationDays >= 3),
        arrayOf("⚡", "Fast Trio", "Complete 3 full fasts", fullFasts >= 3),
        arrayOf("◈", "Long Hauler", "Finish an 18h+ fast", longFast),
        arrayOf("☾", "Sleep Regular", "Sleep goal on 5 nights", sleepDays >= 5),
        arrayOf("✿", "Fruit Regular", "Eat fruit on 5 days", fruitDays >= 5),
        arrayOf("◈", "Protein Pro", "Protein goal on 5 days", proteinDays >= 5),
        arrayOf("✦", "Menu Master", "200 foods tracked", totalItems >= 200),
        arrayOf("✎", "Variety Pack", "Try 40 different foods", distinctFoods >= 40),
        arrayOf("◆", "Cuisine Explorer", "Dishes from 5 categories", catsTried >= 5),
        arrayOf("✦", "World Tour", "Dishes from 12 categories", catsTried >= 12),
        arrayOf("◈", "Dedicated Logger", "Log on 25 days", loggedDays >= 25),
        arrayOf("⬢", "Perfect Week", "7 of last 7 days in goal", within >= 7),
        arrayOf("●", "Habit Formed", "Reach a 14-day streak", streak >= 14),
        arrayOf("★", "Consistency King", "Reach a 30-day streak", streak >= 30),
        arrayOf("⚖", "Weight Watcher", "Log weight on 5 days", weightsCount >= 5),
        arrayOf("◉", "Fast Starter", "Log your first completed fast", store.fastLog.isNotEmpty()),
        arrayOf("◎", "Fast Regular", "Complete 5 full fasts", fullFasts >= 5),
        arrayOf("★", "24-Hour Warrior", "Finish a 24h+ fast", warrior24),
        arrayOf("☀", "Morning Regular", "Breakfast on 10 days", breakfastDays >= 10),
        arrayOf("⬢", "Balance Keeper", "14 days in your goal range", balancedDays >= 14),
        arrayOf("✿", "Fibre Champion", "A 25g-fibre day", fibreDay),
        arrayOf("✦", "Sugar Smart", "Big day, sugar under 25g", sugarSmartDay),
        arrayOf("☾", "Marathon Sleeper", "A 9-hour night", marathonSleeper),
        arrayOf("☾", "Deep Sleeper", "Rate a night Good or Deep", deepSleeper),
        arrayOf("✚", "Recipe Maker", "Create 3 of your own foods", store.customFoods.size >= 3),
        arrayOf("★", "Favourites Curator", "Star 5 favourite foods", store.favs.size >= 5),
        arrayOf("✚", "500 Club", "500 foods tracked all-time", totalItems >= 500),
        arrayOf("✎", "Centurion Taster", "100 different foods tried", distinctFoods >= 100),
        arrayOf("◆", "Half-Century Logger", "Log on 50 different days", loggedDays >= 50)
    )
    val unlocked = defs.count { it[3] as Boolean }
    SectionCard(index = 5) {
        Row(Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.SpaceBetween, verticalAlignment = Alignment.CenterVertically) {
            Column {
                Text("Achievements", style = MaterialTheme.typography.titleMedium, color = Cream)
                Text("Small wins, honestly earned", style = MaterialTheme.typography.bodySmall, color = Muted)
            }
            Box(Modifier.clip(CircleShape).background(Leaf.copy(alpha = 0.14f)).padding(horizontal = 11.dp, vertical = 6.dp)) {
                Text("$unlocked / ${defs.size}", color = Leaf, fontSize = 12.sp, fontWeight = FontWeight.Bold)
            }
        }
        KcalProgressBar(unlocked.toFloat() / defs.size, Leaf, height = 5)
        defs.chunked(3).forEach { row ->
            Row(horizontalArrangement = Arrangement.spacedBy(8.dp), modifier = Modifier.fillMaxWidth()) {
                row.forEach { d ->
                    val ok = d[3] as Boolean
                    Box(
                        Modifier.weight(1f).clip(RoundedCornerShape(16.dp))
                            .background(
                                if (ok) Brush.linearGradient(listOf(Leaf.copy(alpha = 0.26f), LeafDeep.copy(alpha = 0.14f)))
                                else Brush.linearGradient(listOf(Color.White.copy(alpha = 0.035f), Color.White.copy(alpha = 0.02f)))
                            )
                            .border(1.dp, if (ok) Leaf.copy(alpha = 0.30f) else Color.White.copy(alpha = 0.05f), RoundedCornerShape(16.dp))
                            .padding(10.dp)
                    ) {
                        Column(horizontalAlignment = Alignment.CenterHorizontally, modifier = Modifier.fillMaxWidth()) {
                            Box(
                                Modifier.size(34.dp).clip(CircleShape)
                                    .background(if (ok) Leaf else Color.White.copy(alpha = 0.06f)),
                                contentAlignment = Alignment.Center
                            ) {
                                Text(d[0] as String, color = if (ok) Color(0xFF06170D) else Dim, fontSize = 15.sp, fontWeight = FontWeight.Bold)
                            }
                            Spacer(Modifier.height(6.dp))
                            Text(d[1] as String, fontSize = 11.sp, fontWeight = FontWeight.Bold,
                                color = if (ok) Cream else Muted, maxLines = 2)
                            Text(d[2] as String, fontSize = 9.sp, color = if (ok) Muted else Dim, maxLines = 2)
                        }
                    }
                }
                repeat(3 - row.size) { Spacer(Modifier.weight(1f)) }
            }
        }
    }
}
