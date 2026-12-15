package com.johnyohnedev.kcal

import android.content.Context
import android.content.Intent
import android.net.Uri
import android.os.Bundle
import android.widget.Toast
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.compose.animation.AnimatedContent
import androidx.compose.animation.fadeIn
import androidx.compose.animation.fadeOut
import androidx.compose.animation.slideInHorizontally
import androidx.compose.animation.slideInVertically
import androidx.compose.animation.slideOutHorizontally
import androidx.compose.animation.slideOutVertically
import androidx.compose.animation.core.LinearEasing
import androidx.compose.animation.core.RepeatMode
import androidx.compose.animation.core.animateFloat
import androidx.compose.animation.core.animateFloatAsState
import androidx.compose.animation.core.infiniteRepeatable
import androidx.compose.animation.core.rememberInfiniteTransition
import androidx.compose.animation.core.spring
import androidx.compose.animation.core.tween
import androidx.compose.animation.togetherWith
import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.Canvas
import androidx.compose.foundation.border
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.horizontalScroll
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxHeight
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.LazyRow
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.lazy.itemsIndexed
import androidx.compose.foundation.layout.offset
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.text.KeyboardOptions
import androidx.compose.foundation.verticalScroll
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.Add
import androidx.compose.material.icons.filled.Close
import androidx.compose.material.icons.filled.DateRange
import androidx.compose.material.icons.filled.Delete
import androidx.compose.material.icons.filled.Edit
import androidx.compose.material.icons.filled.Home
import androidx.compose.material.icons.filled.Person
import androidx.compose.material.icons.filled.Refresh
import androidx.compose.material.icons.filled.Search
import androidx.compose.material3.AlertDialog
import androidx.compose.material3.AssistChip
import androidx.compose.material3.Button
import androidx.compose.material3.Card
import androidx.compose.material3.CardDefaults
import androidx.compose.material3.FilterChip
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.LinearProgressIndicator
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.NavigationBar
import androidx.compose.material3.NavigationBarItem
import androidx.compose.material3.NavigationBarItemDefaults
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.Scaffold
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.material3.TextButton
import androidx.compose.material3.darkColorScheme
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableDoubleStateOf
import androidx.compose.runtime.mutableFloatStateOf
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.mutableLongStateOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.geometry.Size
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.unit.IntOffset
import androidx.compose.ui.graphics.StrokeCap
import androidx.compose.ui.graphics.drawscope.Stroke
import androidx.compose.ui.hapticfeedback.HapticFeedbackType
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.platform.LocalHapticFeedback
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.font.Font
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.input.KeyboardType
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.delay
import kotlinx.coroutines.launch
import kotlinx.coroutines.withContext
import java.net.HttpURLConnection
import java.net.URL
import java.text.SimpleDateFormat
import java.util.Locale
import kotlin.math.max
import kotlin.math.roundToInt

private const val APP_VERSION = "1.2.2"
private val Cream = Color(0xFFF2EFE3)
private val Turmeric = Color(0xFFF0B64F)
private val Leaf = Color(0xFF3E9B68)
private val Clay = Color(0xFFE8A87C)

// Bundled fonts so the app looks identical on every phone (device fonts ignored)
private val BodyFont = FontFamily(
    Font(R.font.manrope_regular),
    Font(R.font.manrope_medium, FontWeight.Medium),
    Font(R.font.manrope_semibold, FontWeight.SemiBold),
    Font(R.font.manrope_bold, FontWeight.Bold),
    Font(R.font.manrope_extrabold, FontWeight.ExtraBold)
)
private val DisplayFont = FontFamily(
    Font(R.font.fraunces_semibold, FontWeight.SemiBold),
    Font(R.font.fraunces_bold, FontWeight.Bold)
)
private val SageText = Color(0xFFA9C0B0)
private val KcalTypography = androidx.compose.material3.Typography(
    headlineLarge = TextStyle(fontFamily = DisplayFont, fontSize = 32.sp, fontWeight = FontWeight.SemiBold, color = Cream),
    headlineMedium = TextStyle(fontFamily = DisplayFont, fontSize = 28.sp, fontWeight = FontWeight.SemiBold, color = Cream),
    titleLarge = TextStyle(fontFamily = DisplayFont, fontSize = 22.sp, fontWeight = FontWeight.SemiBold, color = Cream),
    titleMedium = TextStyle(fontFamily = BodyFont, fontSize = 16.sp, fontWeight = FontWeight.SemiBold, color = Cream),
    bodyLarge = TextStyle(fontFamily = BodyFont, fontSize = 16.sp, color = Cream),
    bodyMedium = TextStyle(fontFamily = BodyFont, fontSize = 14.sp, color = Cream),
    bodySmall = TextStyle(fontFamily = BodyFont, fontSize = 12.sp, color = SageText),
    labelLarge = TextStyle(fontFamily = BodyFont, fontSize = 14.sp, fontWeight = FontWeight.SemiBold, color = Cream),
    labelMedium = TextStyle(fontFamily = BodyFont, fontSize = 12.sp, fontWeight = FontWeight.SemiBold, color = Cream),
    labelSmall = TextStyle(fontFamily = BodyFont, fontSize = 11.sp, fontWeight = FontWeight.SemiBold, color = SageText)
)

private val ToneColors = listOf(
    Color(0xFF2A7A52) to Cream, Color(0xFFB97E1B) to Color(0xFFFFF3D6),
    Color(0xFFC96F4A) to Color(0xFFFFEFE6), Color(0xFF8A7A2E) to Color(0xFFF7F0D0),
    Color(0xFF5A6258) to Color(0xFFEDEFEA), Color(0xFF7A5638) to Color(0xFFF3E8DA)
)
private val CATS = listOf("All", "Favourites", "Breakfast", "Lunch", "Snacks", "Drinks", "Dinner", "Indian", "Italian", "Japanese", "Chinese", "Mexican", "American", "Middle Eastern", "Thai", "Korean", "Mediterranean", "European", "African", "Soups", "Seafood", "Healthy", "Fruits", "Desserts", "Mine")
private val MEALS = listOf("Breakfast", "Lunch", "Evening", "Dinner")

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        val store = Store(this)
        setContent {
            MaterialTheme(
                typography = KcalTypography,
                colorScheme = darkColorScheme(
                    primary = Color(0xFF46B978), onPrimary = Color.White,
                    secondary = Turmeric, onSecondary = Color(0xFF2A1D05),
                    background = Color(0xFF0B1F14), onBackground = Cream,
                    surface = Color(0xFF142A1E), onSurface = Cream,
                    surfaceVariant = Color(0xFF1B3628), onSurfaceVariant = Color(0xFFA9C0B0),
                    secondaryContainer = Color(0xFF8A5A12), onSecondaryContainer = Cream,
                    primaryContainer = Color(0xFF1E6B48), onPrimaryContainer = Cream,
                    surfaceContainer = Color(0xFF16301F), surfaceContainerLow = Color(0xFF12271A),
                    surfaceContainerHigh = Color(0xFF1B3628), surfaceContainerHighest = Color(0xFF21402F),
                    tertiary = Turmeric, error = Color(0xFFF0957F)
                )
            ) { KcalApp(store) }
        }
    }
}

private fun toast(ctx: Context, msg: String) = Toast.makeText(ctx, msg, Toast.LENGTH_SHORT).show()
private fun fmt(n: Double): String = "%,d".format(Locale("en", "IN"), n.roundToInt())
private fun fmtI(n: Int): String = fmt(n.toDouble())

private data class Plan(
    val bmr: Int, val tdee: Int, val cut: Int, val bulk: Int, val target: Int,
    val protein: Int, val perKg: Double, val waterMl: Int, val glasses: Int,
    val targetW: Double, val weeklyRate: Double, val etaWeeks: Double?,
    val surplus: Int, val w: Double, val pace: Int
)

private fun calcPlan(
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
    return Plan(
        bmr.roundToInt(), tdee.roundToInt(), max(floor, cutRaw.roundToInt()), bulkRaw.roundToInt(),
        target.roundToInt(), (w * perKg).roundToInt(), perKg,
        (w * 35).roundToInt(), max(3, minOf(14, (w * 35 / glassMl).roundToInt())),
        targetW, (rate * 100).roundToInt() / 100.0, eta, surplus, w, pace
    )
}

@Composable
private fun FoodTile(food: Food, size: Int = 48) {
    val (bg, fg) = ToneColors[((food.tone % ToneColors.size) + ToneColors.size) % ToneColors.size]
    Box(
        Modifier.size(size.dp).clip(RoundedCornerShape(14.dp)).background(bg),
        contentAlignment = Alignment.Center
    ) {
        Text(food.name.take(1).uppercase(), color = fg, fontWeight = FontWeight.Bold, fontSize = (size / 2.4).sp)
    }
}

@Composable
private fun AnimatedNumber(value: Int, fontSize: Int = 21) {
    AnimatedContent(
        targetState = value,
        transitionSpec = {
            (slideInVertically(spring(dampingRatio = 0.85f, stiffness = 320f)) { it / 2 } + fadeIn(spring(dampingRatio = 0.85f, stiffness = 320f))) togetherWith
                (slideOutVertically(spring(dampingRatio = 0.85f, stiffness = 320f)) { -it / 2 } + fadeOut(spring(dampingRatio = 0.85f, stiffness = 320f)))
        },
        label = "animatedNumber"
    ) { v -> Text(fmtI(v), fontSize = fontSize.sp, fontWeight = FontWeight.Bold) }
}

@Composable
private fun MacroBar(label: String, value: Double, target: Int, unit: String, color: Color) {
    val anim by animateFloatAsState(
        targetValue = if (target > 0) (value / target).toFloat().coerceIn(0f, 1f) else 0f,
        animationSpec = spring(dampingRatio = 0.8f, stiffness = 300f), label = "macroBar"
    )
    Column(Modifier.fillMaxWidth()) {
        Row(Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.SpaceBetween) {
            Text(label, style = MaterialTheme.typography.bodyMedium, fontWeight = FontWeight.SemiBold)
            Text("${fmt(value)}$unit / $target$unit", style = MaterialTheme.typography.bodySmall, color = MaterialTheme.colorScheme.onSurfaceVariant)
        }
        Spacer(Modifier.height(5.dp))
        LinearProgressIndicator(
            progress = { anim },
            modifier = Modifier.fillMaxWidth().height(7.dp),
            color = color, trackColor = MaterialTheme.colorScheme.surfaceVariant
        )
    }
}

private object EntryCounter { var next = 0 }

@Composable
private fun SectionCard(modifier: Modifier = Modifier, content: @Composable () -> Unit) {
    val idx = remember { EntryCounter.next++ }
    var appeared by remember { mutableStateOf(false) }
    LaunchedEffect(Unit) { delay(((idx % 6) * 55).toLong()); appeared = true }
    val cardAlpha by animateFloatAsState(if (appeared) 1f else 0f, tween(420), label = "cardIn")
    val cardTy by animateFloatAsState(if (appeared) 0f else 26f, spring(dampingRatio = 0.82f, stiffness = 260f), label = "cardY")
    Card(
        modifier.fillMaxWidth().graphicsLayer { alpha = cardAlpha; translationY = cardTy },
        shape = RoundedCornerShape(26.dp),
        border = BorderStroke(1.dp, Color.White.copy(alpha = 0.28f)),
        colors = CardDefaults.cardColors(containerColor = Color.White.copy(alpha = 0.14f), contentColor = Cream),
        elevation = CardDefaults.cardElevation(defaultElevation = 10.dp)
    ) {
        Box {
            Column(Modifier.padding(horizontal = 18.dp, vertical = 16.dp), verticalArrangement = Arrangement.spacedBy(11.dp)) { content() }
            // glass specular highlight along the top edge
            Box(
                Modifier.fillMaxWidth().height(56.dp).background(
                    Brush.verticalGradient(listOf(Color.White.copy(alpha = 0.11f), Color.Transparent))
                )
            )
        }
    }
}

@Composable
private fun KcalApp(store: Store) {
    var screen by remember { mutableIntStateOf(0) }
    var version by remember { mutableIntStateOf(0) }
    val refresh: () -> Unit = { version++ }
    var addFood by remember { mutableStateOf<Food?>(null) }
    var showCustom by remember { mutableStateOf(false) }
    var editFood by remember { mutableStateOf<Food?>(null) }
    val haptics = LocalHapticFeedback.current

    Scaffold(
        containerColor = Color.Transparent,
        bottomBar = {
            NavigationBar(containerColor = Color(0xFF10271A).copy(alpha = 0.88f), tonalElevation = 0.dp) {
                val items = listOf(
                    Triple(Icons.Filled.Home, "Today", 0),
                    Triple(Icons.Filled.Search, "Foods", 1),
                    Triple(Icons.Filled.DateRange, "Progress", 2),
                    Triple(Icons.Filled.Person, "You", 3)
                )
                items.forEach { (icon, label, idx) ->
                    NavigationBarItem(
                        selected = screen == idx,
                        onClick = {
                            if (screen != idx) haptics.performHapticFeedback(HapticFeedbackType.TextHandleMove)
                            screen = idx
                        },
                        icon = { Icon(icon, contentDescription = label) },
                        label = { Text(label, fontSize = 11.sp) },
                        colors = NavigationBarItemDefaults.colors(
                            selectedIconColor = MaterialTheme.colorScheme.onSecondary,
                            indicatorColor = MaterialTheme.colorScheme.secondary,
                            selectedTextColor = MaterialTheme.colorScheme.onBackground,
                            unselectedTextColor = MaterialTheme.colorScheme.onSurfaceVariant
                        )
                    )
                }
            }
        }
    ) { padding ->
        Box(Modifier.padding(padding)) {
            val inf = rememberInfiniteTransition(label = "aurora")
            val drift by inf.animateFloat(
                0f, 42f, infiniteRepeatable(tween(9000, easing = LinearEasing), RepeatMode.Reverse), label = "drift"
            )
            Box(
                Modifier.fillMaxSize().background(
                    Brush.verticalGradient(listOf(Color(0xFF0B1F14), Color(0xFF10271A), Color(0xFF0B1F14)))
                )
            )
            Box(
                Modifier.size(270.dp)
                    .offset { IntOffset(drift.roundToInt(), (drift * 0.6f).roundToInt()) }
                    .clip(CircleShape)
                    .background(Brush.radialGradient(listOf(Color(0xFF2A7A52).copy(alpha = 0.22f), Color.Transparent)))
            )
            Box(
                Modifier.align(Alignment.BottomEnd).size(230.dp)
                    .offset { IntOffset(-drift.roundToInt(), (-drift * 0.5f).roundToInt()) }
                    .clip(CircleShape)
                    .background(Brush.radialGradient(listOf(Color(0xFFD98E1B).copy(alpha = 0.13f), Color.Transparent)))
            )
            Box(
                Modifier.align(Alignment.BottomStart).size(240.dp)
                    .offset { IntOffset((drift * 0.7f).roundToInt(), (-drift * 0.4f).roundToInt()) }
                    .clip(CircleShape)
                    .background(Brush.radialGradient(listOf(Color(0xFFC96F4A).copy(alpha = 0.16f), Color.Transparent)))
            )
            Box(
                Modifier.align(Alignment.CenterEnd).size(200.dp)
                    .offset { IntOffset((-drift * 0.5f).roundToInt(), (drift * 0.8f).roundToInt()) }
                    .clip(CircleShape)
                    .background(Brush.radialGradient(listOf(Color(0xFF2E82A0).copy(alpha = 0.14f), Color.Transparent)))
            )
            AnimatedContent(
                targetState = screen,
                transitionSpec = {
                    val slideSpring = spring<IntOffset>(dampingRatio = 0.88f, stiffness = 300f)
                    val fadeSpring = spring<Float>(dampingRatio = 0.88f, stiffness = 300f)
                    if (targetState > initialState)
                        slideInHorizontally(slideSpring) { it } + fadeIn(fadeSpring) togetherWith slideOutHorizontally(slideSpring) { -it } + fadeOut(fadeSpring)
                    else
                        slideInHorizontally(slideSpring) { -it } + fadeIn(fadeSpring) togetherWith slideOutHorizontally(slideSpring) { it } + fadeOut(fadeSpring)
                },
                label = "screen"
            ) { target ->
                val subscribed = version // read so mutations recompose everything
                when (target) {
                    0 -> TodayScreen(store, refresh, { screen = 1 }, { addFood = it })
                    1 -> FoodsScreen(store, refresh, { addFood = it }, { editFood = null; showCustom = true })
                    2 -> ProgressScreen(store)
                    else -> YouScreen(store, refresh)
                }
            }
        }
    }

    addFood?.let { food ->
        AddFoodDialog(
            store = store,
            food = food,
            onDismiss = { addFood = null },
            onAdded = { addFood = null; screen = 0; refresh() },
            onEdit = { editFood = food; addFood = null; showCustom = true },
            onRefresh = refresh
        )
    }
    if (showCustom) {
        CustomFoodDialog(
            store = store,
            initial = editFood,
            onDismiss = { showCustom = false; editFood = null },
            onSaved = { showCustom = false; editFood = null; refresh() }
        )
    }
}

private fun streakDays(store: Store): Int {
    var n = 0
    var offset = if (store.logsOn(todayKey()).isEmpty()) -1 else 0
    while (store.logsOn(dateKey(offset)).isNotEmpty()) { n++; offset-- }
    return n
}

@Composable
private fun TodayScreen(store: Store, refresh: () -> Unit, onLogFood: () -> Unit, onOpenFood: (Food) -> Unit) {
    val ctx = LocalContext.current
    val today = todayKey()
    val logs = store.logsOn(today)
    val t = totalsOf(logs)
    val eaten = t.kcal.roundToInt()
    val remaining = max(0, store.goal - eaten)
    val frac = if (store.goal > 0) (eaten.toFloat() / store.goal).coerceIn(0f, 1f) else 0f
    val animFrac by animateFloatAsState(frac, spring(dampingRatio = 0.85f, stiffness = 170f), label = "ring")
    val hour = java.util.Calendar.getInstance().get(java.util.Calendar.HOUR_OF_DAY)
    val greeting = when { hour < 5 -> "രാത്രി വന്ദനം"; hour < 12 -> "സുപ്രഭാതം"; hour < 17 -> "ഉച്ചവന്ദനം"; else -> "ശുഭ സന്ധ്യ" }
    val dateText = SimpleDateFormat("EEEE, d MMMM", Locale("en", "IN")).format(java.util.Date())

    // Motivation (computed from today's real log)
    val proteinGoal = (store.goal * 0.18 / 4).roundToInt()
    val (motivTitle, motivText, motivTip) = remember(logs.size, t.kcal, t.sugar, t.p) {
        when {
            logs.isEmpty() -> Triple("A blank banana leaf", "Nothing logged yet — and that's fine. Today is unwritten.", "Start with breakfast: add one protein, one green, and a glass of water before tea.")
            t.sugar > 60 -> Triple("Sweet today — steady tomorrow", "Sugar is up (${fmt(t.sugar)}g so far). Nothing is ruined: let fruit do the sweet-talking tomorrow and save dessert for one planned moment.", "Tomorrow: swap one sweet for a fruit or tender coconut water — same sweetness, plus fibre.")
            eaten > 500 && t.p < proteinGoal * 0.5 -> Triple("Fuel up tomorrow, gently", "Today ran light on protein. One deliberate protein at lunch keeps evening cravings quiet.", "Tomorrow: add ONE protein anchor — egg curry, fish, chicken tikka, or a yogurt parfait.")
            eaten in (store.goal * 0.9).toInt()..(store.goal * 1.05).toInt() && t.p >= proteinGoal * 0.7 ->
                Triple("You nailed the balance", "Calories in zone, protein strong — this rhythm is exactly what works. Repeat it tomorrow.", "Tomorrow: same structure, same colours on the plate. Consistency is your superpower.")
            else -> Triple("A solid day is building", "${fmt(t.kcal)} kcal logged so far. ${if (t.fibre >= 22) "Fibre is genuinely strong." else "Add one fibre-rich side and you're flying."}", "Tomorrow: one green thoran or salad and one fruit. Small steps, steadily.")
        }
    }

    Column(
        Modifier.fillMaxSize().verticalScroll(rememberScrollState()).padding(16.dp),
        verticalArrangement = Arrangement.spacedBy(12.dp)
    ) {
        Row(Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.SpaceBetween, verticalAlignment = Alignment.Top) {
            Column {
                Text(dateText.uppercase(), color = Turmeric, fontSize = 11.sp, fontWeight = FontWeight.Bold)
                Text(greeting + if (store.name.isNotBlank()) ", " + store.name.split(" ").first() else "",
                    style = MaterialTheme.typography.headlineMedium, fontWeight = FontWeight.SemiBold)
            }
            Surface(shape = CircleShape, color = MaterialTheme.colorScheme.surfaceVariant) {
                Text(store.name.firstOrNull()?.uppercase() ?: "K", Modifier.padding(horizontal = 14.dp, vertical = 10.dp),
                    fontWeight = FontWeight.Bold, color = Turmeric)
            }
        }

        Card(shape = RoundedCornerShape(28.dp), border = BorderStroke(1.dp, Color.White.copy(alpha = 0.22f)), elevation = CardDefaults.cardElevation(defaultElevation = 12.dp), colors = CardDefaults.cardColors(containerColor = Color.White.copy(alpha = 0.15f), contentColor = Cream)) {
            Row(Modifier.padding(18.dp), verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(16.dp)) {
                Box(Modifier.size(106.dp), contentAlignment = Alignment.Center) {
                    Canvas(Modifier.fillMaxSize()) {
                        val sw = 11.dp.toPx()
                        drawArc(color = Color(0xFF24402F), startAngle = -90f, sweepAngle = 360f, useCenter = false,
                            style = Stroke(sw, cap = StrokeCap.Round))
                        drawArc(color = Turmeric, startAngle = -90f, sweepAngle = 360f * animFrac, useCenter = false,
                            style = Stroke(sw, cap = StrokeCap.Round))
                    }
                    Column(horizontalAlignment = Alignment.CenterHorizontally) {
                        AnimatedNumber(remaining)
                        Text("kcal left", fontSize = 10.sp, color = MaterialTheme.colorScheme.onSurfaceVariant)
                    }
                }
                Column(verticalArrangement = Arrangement.spacedBy(8.dp)) {
                    Text("●  ${fmtI(eaten)} eaten", fontSize = 13.sp)
                    Text("●  ${fmtI(store.goal)} goal", fontSize = 13.sp, color = MaterialTheme.colorScheme.onSurfaceVariant)
                    Button(onClick = onLogFood) { Text("+  Log food") }
                }
            }
        }

        Card(shape = RoundedCornerShape(26.dp), border = BorderStroke(1.dp, Color.White.copy(alpha = 0.20f)), elevation = CardDefaults.cardElevation(defaultElevation = 10.dp), colors = CardDefaults.cardColors(containerColor = Color.White.copy(alpha = 0.14f), contentColor = Cream)) {
            Column(Modifier.padding(16.dp), verticalArrangement = Arrangement.spacedBy(8.dp)) {
                Text("✦  FOR TOMORROW", color = Turmeric, fontSize = 11.sp, fontWeight = FontWeight.Bold)
                Text(motivTitle, style = MaterialTheme.typography.titleLarge)
                Text(motivText, color = MaterialTheme.colorScheme.onSurfaceVariant, style = MaterialTheme.typography.bodyMedium)
                Surface(shape = RoundedCornerShape(14.dp), color = MaterialTheme.colorScheme.surfaceVariant) {
                    Text("→  $motivTip", Modifier.padding(12.dp), style = MaterialTheme.typography.bodySmall, fontWeight = FontWeight.SemiBold)
                }
            }
        }

        Row(Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.spacedBy(8.dp)) {
            val last = store.logs.lastOrNull()
            if (last != null) {
                AssistChip(onClick = {
                    store.logs.add(last.copy(date = today)); store.save(); refresh()
                    toast(ctx, "Repeated ${last.name}")
                }, label = { Text("↻ Repeat last food") })
            }
            if (logs.isEmpty()) {
                val yest = store.logsOn(dateKey(-1))
                if (yest.isNotEmpty()) AssistChip(onClick = {
                    store.logs.addAll(yest.map { it.copy(date = today) }); store.save(); refresh()
                    toast(ctx, "Copied ${yest.size} item(s) from yesterday")
                }, label = { Text("Copy yesterday") })
            }
            AssistChip(onClick = {
                store.water[today] = (store.water[today] ?: 0) + 1; store.save(); refresh()
            }, label = { Text("+ 250 ml water") })
        }

        Row(Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.spacedBy(12.dp)) {
            SectionCard(Modifier.weight(1f)) {
                Text("Macros today", fontWeight = FontWeight.Bold)
                MacroBar("Protein", t.p, proteinGoal, "g", Leaf)
                MacroBar("Carbs", t.c, (store.goal * 0.5 / 4).roundToInt(), "g", Turmeric)
                MacroBar("Fat", t.f, (store.goal * 0.32 / 9).roundToInt(), "g", Clay)
            }
            val glasses = store.water[today] ?: 0
            SectionCard(Modifier.weight(1f)) {
                Text("Water", fontWeight = FontWeight.Bold)
                Text("$glasses / ${store.waterGoal} glasses · ${(glasses * store.glassMl / 1000.0).toString().take(4)} L",
                    style = MaterialTheme.typography.bodySmall, color = MaterialTheme.colorScheme.onSurfaceVariant)
                LinearProgressIndicator(
                    progress = { if (store.waterGoal > 0) (glasses.toFloat() / store.waterGoal).coerceIn(0f, 1f) else 0f },
                    modifier = Modifier.fillMaxWidth().height(8.dp), color = Color(0xFF4AA8C4),
                    trackColor = MaterialTheme.colorScheme.surfaceVariant)
                Text("${fmtI(glasses * store.glassMl)} ml", style = MaterialTheme.typography.bodySmall)
                Row(horizontalArrangement = Arrangement.spacedBy(10.dp)) {
                    OutlinedButton(onClick = {
                        store.water[today] = max(0, glasses - 1); store.save(); refresh()
                    }) { Text("−") }
                    Button(onClick = {
                        store.water[today] = minOf(20, glasses + 1); store.save(); refresh()
                        if (store.water[today] == store.waterGoal) toast(ctx, "Water goal reached")
                    }) { Text("+") }
                }
            }
        }

        FastCard(store, refresh)
        SleepCard(store, refresh)

        SectionCard {
            Row(Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.SpaceBetween) {
                Text("This week", fontWeight = FontWeight.Bold)
                Text("${streakDays(store)}-day streak", style = MaterialTheme.typography.bodySmall, color = Turmeric)
            }
            Row(Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.SpaceBetween) {
                for (off in 6 downTo 0) {
                    val dayLogs = store.logsOn(dateKey(-off))
                    val tot = totalsOf(dayLogs).kcal.roundToInt()
                    val done = tot > 0 && tot <= store.goal * 1.08
                    Column(horizontalAlignment = Alignment.CenterHorizontally, verticalArrangement = Arrangement.spacedBy(5.dp)) {
                        Text("SMTWTFS"[((java.util.Calendar.getInstance().apply { add(java.util.Calendar.DAY_OF_YEAR, -off) }.get(java.util.Calendar.DAY_OF_WEEK) - 1))].toString(),
                            fontSize = 10.sp, color = MaterialTheme.colorScheme.onSurfaceVariant, fontWeight = FontWeight.Bold)
                        Box(
                            Modifier.size(38.dp).clip(CircleShape)
                                .background(if (done) MaterialTheme.colorScheme.primary else MaterialTheme.colorScheme.surfaceVariant)
                                .then(if (off == 0) Modifier.background(Color.Transparent) else Modifier),
                            contentAlignment = Alignment.Center
                        ) {
                            Text(if (done) "✓" else if (tot >= 1000) "${tot / 1000.0}".dropLast(2) + "k" else "$tot",
                                fontSize = 11.sp, fontWeight = FontWeight.Bold,
                                color = if (done) Color.White else MaterialTheme.colorScheme.onSurfaceVariant)
                        }
                    }
                }
            }
        }

        Text("Today’s meals", style = MaterialTheme.typography.titleLarge)
        if (logs.isEmpty()) {
            SectionCard {
                Text("Nothing logged yet", fontWeight = FontWeight.Bold, style = MaterialTheme.typography.titleMedium)
                Text("Log your first meal — it will show up here, with macros per meal.",
                    color = MaterialTheme.colorScheme.onSurfaceVariant, style = MaterialTheme.typography.bodyMedium)
                Button(onClick = onLogFood) { Text("Add your first food") }
            }
        }
        MEALS.forEach { meal ->
            val items = logs.filter { it.meal == meal }
            if (items.isNotEmpty()) {
                val mt = totalsOf(items)
                Column(verticalArrangement = Arrangement.spacedBy(6.dp)) {
                    Row(Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.SpaceBetween) {
                        Text(meal.uppercase(), fontSize = 12.sp, fontWeight = FontWeight.Bold)
                        Text("${fmt(mt.kcal)} kcal", color = Turmeric, fontSize = 12.sp, fontWeight = FontWeight.Bold)
                    }
                    Text("P ${fmt(mt.p)}g · C ${fmt(mt.c)}g · F ${fmt(mt.f)}g · Fibre ${fmt(mt.fibre)}g · Sugar ${fmt(mt.sugar)}g",
                        fontSize = 11.sp, color = MaterialTheme.colorScheme.onSurfaceVariant)
                    items.forEach { entry ->
                        val food = store.allFoods().find { it.id == entry.foodId }
                            ?: Food(entry.foodId, entry.name, serving = entry.serving)
                        Surface(shape = RoundedCornerShape(18.dp), color = Color.White.copy(alpha = 0.07f), border = BorderStroke(1.dp, Color.White.copy(alpha = 0.14f)), modifier = Modifier.fillMaxWidth()) {
                            Row(Modifier.padding(10.dp), verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(10.dp)) {
                                FoodTile(food, 44)
                                Column(Modifier.weight(1f)) {
                                    Text(entry.name, fontWeight = FontWeight.SemiBold, maxLines = 1, overflow = TextOverflow.Ellipsis)
                                    Text("${entry.qty} × ${entry.serving} · P ${fmt(entry.p * entry.qty)}g · C ${fmt(entry.c * entry.qty)}g · F ${fmt(entry.f * entry.qty)}g",
                                        fontSize = 11.sp, color = MaterialTheme.colorScheme.onSurfaceVariant, maxLines = 1, overflow = TextOverflow.Ellipsis)
                                }
                                Text(fmt(entry.kcal * entry.qty), fontWeight = FontWeight.Bold)
                                IconButton(onClick = {
                                    store.logs.remove(entry); store.save(); refresh()
                                }) { Icon(Icons.Filled.Delete, contentDescription = "Remove", tint = MaterialTheme.colorScheme.onSurfaceVariant) }
                            }
                        }
                    }
                }
            }
        }
        Spacer(Modifier.height(8.dp))
    }
}

@Composable
private fun FastCard(store: Store, refresh: () -> Unit) {
    val ctx = LocalContext.current
    var nowMs by remember { mutableLongStateOf(System.currentTimeMillis()) }
    LaunchedEffect(store.fastStartMs) {
        while (store.fastStartMs > 0L) { delay(1000); nowMs = System.currentTimeMillis() }
    }
    val active = store.fastStartMs > 0L
    val elapsedH = if (active) (nowMs - store.fastStartMs) / 3600000.0 else 0.0
    SectionCard {
        Row(Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.SpaceBetween, verticalAlignment = Alignment.CenterVertically) {
            Text(if (active) "Fasting · goal ${store.fastGoalH}h" else "Fast · not fasting", fontWeight = FontWeight.Bold)
            if (active) {
                val s = ((nowMs - store.fastStartMs) / 1000)
                Text("%d:%02d:%02d".format(s / 3600, (s % 3600) / 60, s % 60), color = Turmeric, fontWeight = FontWeight.Bold)
            }
        }
        if (active) LinearProgressIndicator(
            progress = { (elapsedH / store.fastGoalH).toFloat().coerceIn(0f, 1f) },
            modifier = Modifier.fillMaxWidth().height(8.dp), color = Leaf, trackColor = MaterialTheme.colorScheme.surfaceVariant)
        Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
            listOf(12, 16, 18, 20).forEach { h ->
                FilterChip(selected = store.fastGoalH == h, onClick = {
                    store.fastGoalH = h; store.save(); refresh()
                }, label = { Text("${h}h") })
            }
        }
        if (active) {
            OutlinedButton(onClick = {
                val hours = ((System.currentTimeMillis() - store.fastStartMs) / 3600000.0 * 100).roundToInt() / 100.0
                store.fastLog.add(0, Triple(hours, store.fastGoalH, System.currentTimeMillis()))
                while (store.fastLog.size > 30) store.fastLog.removeLast()
                store.fastStartMs = 0L; store.save(); refresh()
                toast(ctx, "Fast logged: $hours hours")
            }, modifier = Modifier.fillMaxWidth()) { Text("End fast & log") }
        } else {
            val last = store.fastLog.firstOrNull()
            Text(last?.let { "Last fast: ${it.first}h of ${it.second}h goal. Stack another one." }
                ?: "Try 16:8 — eat within an 8-hour window. Water and black tea don't break it.",
                style = MaterialTheme.typography.bodySmall, color = MaterialTheme.colorScheme.onSurfaceVariant)
            Button(onClick = {
                store.fastStartMs = System.currentTimeMillis(); store.save(); refresh()
                toast(ctx, "Fast started — ${store.fastGoalH}h goal")
            }, modifier = Modifier.fillMaxWidth()) { Text("Start fast") }
        }
    }
}

@Composable
private fun SleepCard(store: Store, refresh: () -> Unit) {
    val ctx = LocalContext.current
    val saved = store.sleep[todayKey()]
    var bed by remember(todayKey()) { mutableStateOf(saved?.bed ?: "") }
    var wake by remember(todayKey()) { mutableStateOf(saved?.wake ?: "") }
    var quality by remember(todayKey()) { mutableIntStateOf(saved?.quality ?: 3) }
    val valid = bed.matches(Regex("\\d{2}:\\d{2}")) && wake.matches(Regex("\\d{2}:\\d{2}"))
    val mins = if (valid) sleepMinutes(bed, wake) else 0
    SectionCard {
        Row(Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.SpaceBetween, verticalAlignment = Alignment.CenterVertically) {
            Text("Sleep · last night", fontWeight = FontWeight.Bold)
            Text(if (valid) "${mins / 60}h %02dm".format(mins % 60) else "—", color = Turmeric, fontWeight = FontWeight.Bold, fontSize = 20.sp)
        }
        Row(horizontalArrangement = Arrangement.spacedBy(10.dp)) {
            OutlinedTextField(value = bed, onValueChange = { bed = it }, label = { Text("Bedtime (23:00)") },
                modifier = Modifier.weight(1f), singleLine = true,
                keyboardOptions = KeyboardOptions(keyboardType = KeyboardType.Number))
            OutlinedTextField(value = wake, onValueChange = { wake = it }, label = { Text("Woke up (07:00)") },
                modifier = Modifier.weight(1f), singleLine = true,
                keyboardOptions = KeyboardOptions(keyboardType = KeyboardType.Number))
        }
        Row(horizontalArrangement = Arrangement.spacedBy(6.dp)) {
            listOf(1 to "Rough", 2 to "Light", 3 to "Okay", 4 to "Good", 5 to "Deep").forEach { (q, label) ->
                FilterChip(selected = quality == q, onClick = { quality = q }, label = { Text(label, fontSize = 11.sp) })
            }
        }
        Text(
            when {
                !valid -> "No sleep logged yet — set bedtime and wake-up, then tap Save last night."
                mins >= store.sleepGoalH * 60 -> "That's at/above your ${store.sleepGoalH}h goal. Nicely rested."
                else -> "${(store.sleepGoalH * 60 - mins) / 60}h short of your ${store.sleepGoalH}h goal — no guilt, just notice it."
            },
            style = MaterialTheme.typography.bodySmall, color = MaterialTheme.colorScheme.onSurfaceVariant)
        Button(onClick = {
            if (!valid) { toast(ctx, "Set bedtime and wake-up time first"); return@Button }
            store.sleep[todayKey()] = SleepRec(bed, wake, quality); store.save(); refresh()
            toast(ctx, "Sleep saved — ${mins / 60}h ${mins % 60}m")
        }, modifier = Modifier.fillMaxWidth()) { Text("Save last night") }
    }
}

@Composable
private fun FoodsScreen(store: Store, refresh: () -> Unit, onOpenFood: (Food) -> Unit, onCustom: () -> Unit) {
    var query by remember { mutableStateOf("") }
    var cat by remember { mutableStateOf("All") }
    var sortIdx by remember { mutableIntStateOf(0) }
    val sortLabels = listOf("Sort: Default", "Sort: Kcal ↑", "Sort: Kcal ↓", "Sort: Protein")
    val haptics = LocalHapticFeedback.current

    val q = query.trim().lowercase()
    var foods = store.allFoods().filter { f ->
        val inCat = cat == "All" || (cat == "Mine" && f.custom) || (cat == "Favourites" && store.favs.contains(f.id)) || f.cat == cat
        inCat && (q.isBlank() || "${f.name} ${f.ml} ${f.cat} ${f.serving}".lowercase().contains(q))
    }
    foods = when (sortIdx) {
        1 -> foods.sortedBy { it.kcal }
        2 -> foods.sortedByDescending { it.kcal }
        3 -> foods.sortedByDescending { it.p }
        else -> foods
    }
    val recent = remember(store.logs.size) {
        val seen = LinkedHashMap<String, Food>()
        for (off in 0..13) {
            val day = store.logsOn(dateKey(-off)).asReversed()
            for (l in day) {
                if (seen.containsKey(l.foodId)) continue
                val f = store.allFoods().find { it.id == l.foodId } ?: store.allFoods().find { it.name == l.name }
                if (f != null) seen[l.foodId.ifBlank { l.name }] = f
                if (seen.size >= 10) break
            }
            if (seen.size >= 10) break
        }
        seen.values.toList()
    }

    Column(Modifier.fillMaxSize().padding(horizontal = 16.dp)) {
        Spacer(Modifier.height(14.dp))
        Text("കേരള ഭക്ഷണം", color = Turmeric, fontSize = 11.sp, fontWeight = FontWeight.Bold)
        Text("Foods", style = MaterialTheme.typography.headlineLarge, fontWeight = FontWeight.SemiBold)
        Text("Kerala classics, pan-Indian favourites and world flavours — every food individual, no combos.",
            style = MaterialTheme.typography.bodyMedium, color = MaterialTheme.colorScheme.onSurfaceVariant)
        Spacer(Modifier.height(10.dp))
        OutlinedTextField(
            value = query, onValueChange = { query = it },
            placeholder = { Text("Search puttu, sushi, tacos…") },
            leadingIcon = { Icon(Icons.Filled.Search, contentDescription = "Search") },
            modifier = Modifier.fillMaxWidth(), singleLine = true,
            shape = RoundedCornerShape(99.dp)
        )
        Spacer(Modifier.height(10.dp))
        LazyRow(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
            items(CATS) { c ->
                FilterChip(selected = cat == c, onClick = { cat = c }, label = { Text(if (c == "Mine") "Mine ✦" else if (c == "Favourites") "★ Favourites" else c) })
            }
        }
        Spacer(Modifier.height(8.dp))
        Row(Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.SpaceBetween, verticalAlignment = Alignment.CenterVertically) {
            Text("${foods.size} foods", style = MaterialTheme.typography.bodySmall, fontWeight = FontWeight.Bold,
                color = MaterialTheme.colorScheme.onSurfaceVariant)
            Row {
                TextButton(onClick = { sortIdx = (sortIdx + 1) % sortLabels.size; haptics.performHapticFeedback(HapticFeedbackType.TextHandleMove) }) {
                    Text(sortLabels[sortIdx])
                }
                TextButton(onClick = onCustom) { Text("+ My own food") }
            }
        }
        if (cat == "All" && q.isBlank() && recent.isNotEmpty()) {
            Text("Recently eaten", style = MaterialTheme.typography.bodySmall, fontWeight = FontWeight.Bold,
                color = MaterialTheme.colorScheme.onSurfaceVariant)
            Spacer(Modifier.height(6.dp))
            LazyRow(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                items(recent) { f ->
                    Surface(shape = RoundedCornerShape(99.dp), color = Color.White.copy(alpha = 0.07f), border = BorderStroke(1.dp, Color.White.copy(alpha = 0.14f)),
                        modifier = Modifier.clickable { onOpenFood(f) }) {
                        Row(Modifier.padding(start = 6.dp, end = 14.dp, top = 6.dp, bottom = 6.dp),
                            verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                            FoodTile(f, 34)
                            Column {
                                Text(f.name, fontSize = 13.sp, fontWeight = FontWeight.SemiBold, maxLines = 1, overflow = TextOverflow.Ellipsis)
                                Text("${f.kcal} kcal", fontSize = 11.sp, color = MaterialTheme.colorScheme.onSurfaceVariant)
                            }
                        }
                    }
                }
            }
            Spacer(Modifier.height(8.dp))
        }
        if (foods.isEmpty()) {
            Text("No foods match — try “puttu”, “sushi” or “tacos”.",
                Modifier.padding(vertical = 24.dp), color = MaterialTheme.colorScheme.onSurfaceVariant)
        }
        LazyColumn(verticalArrangement = Arrangement.spacedBy(9.dp), contentPadding = PaddingValues(bottom = 16.dp)) {
            itemsIndexed(foods, key = { _, f -> f.id }) { index, f ->
                var appeared by remember(f.id) { mutableStateOf(false) }
                LaunchedEffect(f.id) { delay((minOf(index, 8) * 40).toLong()); appeared = true }
                val rowAlpha by animateFloatAsState(if (appeared) 1f else 0f, tween(360), label = "rowIn")
                val rowTy by animateFloatAsState(if (appeared) 0f else 16f, spring(dampingRatio = 0.85f, stiffness = 320f), label = "rowY")
                Surface(shape = RoundedCornerShape(20.dp), color = Color.White.copy(alpha = 0.07f), border = BorderStroke(1.dp, Color.White.copy(alpha = 0.14f)),
                    modifier = Modifier.fillMaxWidth()
                        .graphicsLayer { alpha = rowAlpha; translationY = rowTy }
                        .clickable { onOpenFood(f) }) {
                    Row(Modifier.padding(12.dp), verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(12.dp)) {
                        FoodTile(f)
                        Column(Modifier.weight(1f)) {
                            Text(f.name + if (store.favs.contains(f.id)) "  ★" else "", fontWeight = FontWeight.SemiBold,
                                maxLines = 1, overflow = TextOverflow.Ellipsis)
                            Text(if (f.ml.isNotBlank()) "${f.ml} · ${f.serving}" else f.serving,
                                fontSize = 12.sp, color = MaterialTheme.colorScheme.onSurfaceVariant, maxLines = 1, overflow = TextOverflow.Ellipsis)
                            Text("P ${f.p}g · C ${f.c}g · F ${f.f}g · Fibre ${f.fibre}g · Sugar ${f.sugar}g",
                                fontSize = 11.sp, color = MaterialTheme.colorScheme.onSurfaceVariant, maxLines = 1, overflow = TextOverflow.Ellipsis)
                        }
                        Column(horizontalAlignment = Alignment.End) {
                            Text("${f.kcal}", fontWeight = FontWeight.Bold, fontSize = 17.sp)
                            Text("kcal", fontSize = 10.sp, color = MaterialTheme.colorScheme.onSurfaceVariant)
                        }
                        Surface(shape = CircleShape, color = MaterialTheme.colorScheme.primary,
                            modifier = Modifier.size(34.dp).clickable { onOpenFood(f) }) {
                            Box(contentAlignment = Alignment.Center) { Icon(Icons.Filled.Add, contentDescription = "Log", tint = Color.White) }
                        }
                    }
                }
            }
        }
    }
}

@Composable
private fun AddFoodDialog(
    store: Store, food: Food, onDismiss: () -> Unit, onAdded: () -> Unit,
    onEdit: () -> Unit, onRefresh: () -> Unit
) {
    val ctx = LocalContext.current
    val haptics = LocalHapticFeedback.current
    var qty by remember(food.id) { mutableDoubleStateOf(1.0) }
    var gramsMode by remember(food.id) { mutableStateOf(false) }
    var gramsText by remember(food.id) { mutableStateOf("") }
    var meal by remember(food.id) { mutableStateOf(when (food.cat) {
        "Breakfast" -> "Breakfast"; "Lunch" -> "Lunch"; "Snacks", "Drinks" -> "Evening"; "Dinner" -> "Dinner"; else -> "Lunch"
    }) }
    val isFav = store.favs.contains(food.id)
    val per100 = if (food.grams > 0) food.grams else 0

    fun pctOf(value: Int, goalG: Double): Int = if (goalG > 0) ((value * qty) / goalG * 100).roundToInt() else 0

    AlertDialog(
        containerColor = Color(0xFF173325),
        onDismissRequest = onDismiss,
        title = {
            Row(verticalAlignment = Alignment.CenterVertically) {
                FoodTile(food, 52)
                Spacer(Modifier.width(12.dp))
                Column(Modifier.weight(1f)) {
                    Text(food.name, style = MaterialTheme.typography.titleLarge)
                    Text("${food.ml} · ${food.serving}", style = MaterialTheme.typography.bodySmall,
                        color = MaterialTheme.colorScheme.onSurfaceVariant)
                }
                IconButton(onClick = {
                    if (isFav) store.favs.remove(food.id) else store.favs.add(food.id)
                    store.save(); onRefresh()
                }) { Text(if (isFav) "★" else "☆", fontSize = 24.sp, color = if (isFav) Turmeric else MaterialTheme.colorScheme.onSurfaceVariant) }
                IconButton(onClick = onDismiss) { Icon(Icons.Filled.Close, contentDescription = "Close") }
            }
        },
        text = {
            Column(Modifier.verticalScroll(rememberScrollState()), verticalArrangement = Arrangement.spacedBy(10.dp)) {
                if (per100 > 0) {
                    val k = 100.0 / per100
                    Text("Per 100 g: ${fmt(food.kcal * k)} kcal · P ${fmt(food.p * k)}g · C ${fmt(food.c * k)}g · F ${fmt(food.f * k)}g",
                        color = Turmeric, fontSize = 12.5.sp, fontWeight = FontWeight.Bold)
                }
                val stats = listOf(
                    "Calories" to "${fmt(food.kcal * qty)} kcal",
                    "Protein" to "${fmt(food.p * qty)}g · ${pctOf(food.p, store.goal * 0.18 / 4)}%",
                    "Carbs" to "${fmt(food.c * qty)}g · ${pctOf(food.c, store.goal * 0.5 / 4)}%",
                    "Fat" to "${fmt(food.f * qty)}g · ${pctOf(food.f, store.goal * 0.32 / 9)}%",
                    "Fibre" to "${fmt(food.fibre * qty)}g",
                    "Sugar" to "${fmt(food.sugar * qty)}g",
                    "Sodium" to "${fmt(food.sodium * qty)}mg",
                    "Serving" to food.serving.split("·").first().trim(),
                    "Category" to food.cat
                )
                stats.chunked(3).forEach { row ->
                    Row(horizontalArrangement = Arrangement.spacedBy(8.dp), modifier = Modifier.fillMaxWidth()) {
                        row.forEach { (label, value) ->
                            Surface(shape = RoundedCornerShape(14.dp), color = MaterialTheme.colorScheme.surfaceVariant, modifier = Modifier.weight(1f)) {
                                Column(Modifier.padding(8.dp), horizontalAlignment = Alignment.CenterHorizontally) {
                                    Text(value, fontWeight = FontWeight.Bold, fontSize = 13.sp, maxLines = 1, overflow = TextOverflow.Ellipsis)
                                    Text(label.uppercase(), fontSize = 9.sp, color = MaterialTheme.colorScheme.onSurfaceVariant)
                                }
                            }
                        }
                    }
                }
                Text("How much?", style = MaterialTheme.typography.bodySmall, fontWeight = FontWeight.Bold)
                Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                    listOf(0.5 to "½ serving", 1.0 to "1 serving", 1.5 to "1½", 2.0 to "2 servings").forEach { (q, label) ->
                        FilterChip(selected = !gramsMode && qty == q, onClick = {
                            qty = q; gramsMode = false; gramsText = ""
                        }, label = { Text(label) })
                    }
                }
                if (per100 > 0) {
                    OutlinedTextField(
                        value = gramsText,
                        onValueChange = { v ->
                            gramsText = v
                            val g = v.toDoubleOrNull()
                            if (g != null && g > 0) { gramsMode = true; qty = g / per100 }
                            else if (v.isEmpty()) { gramsMode = false; qty = 1.0 }
                        },
                        label = { Text("Or weigh it (g) — typical ${per100}g") },
                        modifier = Modifier.fillMaxWidth(), singleLine = true,
                        keyboardOptions = KeyboardOptions(keyboardType = KeyboardType.Decimal)
                    )
                }
                Text("Add to", style = MaterialTheme.typography.bodySmall, fontWeight = FontWeight.Bold)
                Row(horizontalArrangement = Arrangement.spacedBy(8.dp), modifier = Modifier.horizontalScroll(rememberScrollState())) {
                    MEALS.forEach { m ->
                        FilterChip(selected = meal == m, onClick = { meal = m }, label = { Text(m) })
                    }
                }
                if (food.custom) {
                    Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                        OutlinedButton(onClick = onEdit, modifier = Modifier.weight(1f)) {
                            Icon(Icons.Filled.Edit, contentDescription = null, modifier = Modifier.size(16.dp))
                            Spacer(Modifier.width(6.dp)); Text("Edit")
                        }
                        OutlinedButton(onClick = {
                            store.customFoods.removeAll { it.id == food.id }
                            store.favs.remove(food.id); store.save(); onRefresh(); onDismiss()
                            toast(ctx, "Deleted " + food.name)
                        }, modifier = Modifier.weight(1f)) {
                            Icon(Icons.Filled.Delete, contentDescription = null, modifier = Modifier.size(16.dp))
                            Spacer(Modifier.width(6.dp)); Text("Delete")
                        }
                    }
                }
            }
        },
        confirmButton = {
            Button(onClick = {
                haptics.performHapticFeedback(HapticFeedbackType.LongPress)
                val gramsVal = gramsText.toDoubleOrNull()
                store.logs.add(
                    LogEntry(
                        date = todayKey(), foodId = food.id, name = food.name,
                        serving = if (gramsMode && gramsVal != null) "${gramsVal.roundToInt()} g weighed" else food.serving,
                        qty = qty, meal = meal, kcal = food.kcal, p = food.p, c = food.c,
                        f = food.f, fibre = food.fibre, sugar = food.sugar, sodium = food.sodium
                    )
                )
                store.save(); onAdded()
                toast(ctx, "Added ${food.name} · ${fmt(food.kcal * qty)} kcal")
            }) { Text("Add · ${fmt(food.kcal * qty)} kcal") }
        },
        dismissButton = { TextButton(onClick = onDismiss) { Text("Cancel") } }
    )
}

@Composable
private fun CustomFoodDialog(store: Store, initial: Food?, onDismiss: () -> Unit, onSaved: () -> Unit) {
    val ctx = LocalContext.current
    var name by remember(initial?.id) { mutableStateOf(initial?.name ?: "") }
    var serving by remember(initial?.id) { mutableStateOf(initial?.serving?.replace(Regex("\\s*·\\s*\\d+\\s*(g|ml)$"), "") ?: "") }
    var grams by remember(initial?.id) { mutableStateOf(initial?.let { if (it.grams > 0) it.grams.toString() else "" } ?: "") }
    var kcal by remember(initial?.id) { mutableStateOf(initial?.kcal?.toString() ?: "") }
    var p by remember(initial?.id) { mutableStateOf(initial?.p?.takeIf { it > 0 }?.toString() ?: "") }
    var c by remember(initial?.id) { mutableStateOf(initial?.c?.takeIf { it > 0 }?.toString() ?: "") }
    var f by remember(initial?.id) { mutableStateOf(initial?.f?.takeIf { it > 0 }?.toString() ?: "") }
    var fibre by remember(initial?.id) { mutableStateOf(initial?.fibre?.takeIf { it > 0 }?.toString() ?: "") }
    var sugar by remember(initial?.id) { mutableStateOf(initial?.sugar?.takeIf { it > 0 }?.toString() ?: "") }
    var sodium by remember(initial?.id) { mutableStateOf(initial?.sodium?.takeIf { it > 0 }?.toString() ?: "") }
    var cat by remember(initial?.id) { mutableStateOf(initial?.cat ?: "Lunch") }
    val cats = CATS.filter { it != "All" && it != "Favourites" && it != "Mine" }

    @Composable
    fun NumField(label: String, value: String, set: (String) -> Unit, mod: Modifier) {
        OutlinedTextField(value, set, label = { Text(label) }, modifier = mod, singleLine = true,
            keyboardOptions = KeyboardOptions(keyboardType = KeyboardType.Decimal))
    }

    AlertDialog(
        containerColor = Color(0xFF173325),
        onDismissRequest = onDismiss,
        title = { Text(if (initial == null) "My own food" else "Edit my food") },
        text = {
            Column(Modifier.verticalScroll(rememberScrollState()), verticalArrangement = Arrangement.spacedBy(10.dp)) {
                OutlinedTextField(name, { name = it }, label = { Text("Food name") }, modifier = Modifier.fillMaxWidth(), singleLine = true)
                Row(horizontalArrangement = Arrangement.spacedBy(10.dp)) {
                    OutlinedTextField(serving, { serving = it }, label = { Text("Serving") }, modifier = Modifier.weight(1f), singleLine = true)
                    OutlinedTextField(kcal, { kcal = it }, label = { Text("Calories (kcal)") }, modifier = Modifier.weight(1f), singleLine = true,
                        keyboardOptions = KeyboardOptions(keyboardType = KeyboardType.Number))
                }
                Row(horizontalArrangement = Arrangement.spacedBy(10.dp)) {
                    NumField("Serving weight (g)", grams, { grams = it }, Modifier.weight(1f))
                    Spacer(Modifier.weight(1f))
                }
                Text("Category", style = MaterialTheme.typography.bodySmall, fontWeight = FontWeight.Bold)
                LazyRow(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                    items(cats) { ch -> FilterChip(selected = cat == ch, onClick = { cat = ch }, label = { Text(ch) }) }
                }
                Text("Macros per serving (optional, grams · sodium mg)", style = MaterialTheme.typography.bodySmall, fontWeight = FontWeight.Bold)
                listOf(
                    Triple("Protein g", p) { v: String -> p = v },
                    Triple("Carbs g", c) { v: String -> c = v },
                    Triple("Fat g", f) { v: String -> f = v },
                    Triple("Fibre g", fibre) { v: String -> fibre = v },
                    Triple("Sugar g", sugar) { v: String -> sugar = v },
                    Triple("Sodium mg", sodium) { v: String -> sodium = v }
                ).chunked(3).forEach { row ->
                    Row(horizontalArrangement = Arrangement.spacedBy(10.dp)) {
                        row.forEach { (label, value, set) -> NumField(label, value, set, Modifier.weight(1f)) }
                    }
                }
            }
        },
        confirmButton = {
            Button(onClick = {
                val kcalInt = kcal.toIntOrNull()
                if (name.isBlank() || kcalInt == null || kcalInt <= 0) {
                    toast(ctx, "Give it a name and calories"); return@Button
                }
                val gramsInt = grams.toIntOrNull() ?: 0
                val servText = serving.ifBlank { "1 serving" }
                val finalServing = if (gramsInt > 0 && !Regex("\\d+\\s*(g|ml)\\b").containsMatchIn(servText))
                    "$servText · $gramsInt g" else servText
                val entry = Food(
                    id = initial?.id ?: ("custom-" + System.currentTimeMillis()),
                    name = name.trim(), ml = name.trim(), cat = cat, serving = finalServing,
                    grams = gramsInt, kcal = kcalInt,
                    p = p.toIntOrNull() ?: 0, c = c.toIntOrNull() ?: 0, f = f.toIntOrNull() ?: 0,
                    fibre = fibre.toIntOrNull() ?: 0, sugar = sugar.toIntOrNull() ?: 0,
                    sodium = sodium.toIntOrNull() ?: 0,
                    tone = initial?.tone ?: (store.customFoods.size % 6), custom = true
                )
                if (initial == null) store.customFoods.add(entry)
                else {
                    val idx = store.customFoods.indexOfFirst { it.id == initial.id }
                    if (idx >= 0) store.customFoods[idx] = entry else store.customFoods.add(entry)
                }
                store.save(); onSaved()
                toast(ctx, if (initial == null) "Saved to Mine" else "Updated")
            }) { Text("Save food") }
        },
        dismissButton = { TextButton(onClick = onDismiss) { Text("Cancel") } }
    )
}

@Composable
private fun ProgressScreen(store: Store) {
    val totals7 = (6 downTo 0).map { off -> totalsOf(store.logsOn(dateKey(-off))).kcal.roundToInt() }
    val maxV = max(store.goal * 1.15f, totals7.maxOrNull()?.toFloat() ?: 1f)
    val avg = if (totals7.isNotEmpty()) totals7.average() else 0.0
    val loggedDays = totals7.count { it > 0 }
    var weightText by remember { mutableStateOf(store.bodyWeight.toString()) }
    val ctx = LocalContext.current

    Column(
        Modifier.fillMaxSize().verticalScroll(rememberScrollState()).padding(16.dp),
        verticalArrangement = Arrangement.spacedBy(12.dp)
    ) {
        Text("പുരോഗതി", color = Turmeric, fontSize = 11.sp, fontWeight = FontWeight.Bold)
        Text("Progress", style = MaterialTheme.typography.headlineLarge)
        Text("Gentle patterns, not guilt trips.", color = MaterialTheme.colorScheme.onSurfaceVariant)

        SectionCard {
            Row(Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.SpaceBetween) {
                Text("Last 7 days", fontWeight = FontWeight.Bold)
                Text("avg ${fmt(avg)} kcal", style = MaterialTheme.typography.bodySmall, color = MaterialTheme.colorScheme.onSurfaceVariant)
            }
            Row(Modifier.height(150.dp).fillMaxWidth(), horizontalArrangement = Arrangement.spacedBy(8.dp), verticalAlignment = Alignment.Bottom) {
                totals7.forEachIndexed { i, v ->
                    val off = 6 - i
                    val color = if (off == 0) Turmeric else if (v > store.goal) Clay else Leaf
                    val animFrac by animateFloatAsState(if (maxV > 0f) v / maxV else 0f, spring(dampingRatio = 0.8f, stiffness = 240f), label = "kcalBar")
                    Column(Modifier.weight(1f), horizontalAlignment = Alignment.CenterHorizontally, verticalArrangement = Arrangement.Bottom) {
                        Box(
                            Modifier.width(30.dp).height(max(8, (150 * animFrac).toInt()).dp)
                                .clip(RoundedCornerShape(topStart = 10.dp, topEnd = 10.dp, bottomStart = 4.dp, bottomEnd = 4.dp))
                                .background(color)
                        )
                        Spacer(Modifier.height(5.dp))
                        val cal = java.util.Calendar.getInstance().apply { add(java.util.Calendar.DAY_OF_YEAR, -off) }
                        Text("SMTWTFS"[cal.get(java.util.Calendar.DAY_OF_WEEK) - 1].toString(), fontSize = 10.sp,
                            color = MaterialTheme.colorScheme.onSurfaceVariant)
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
                style = MaterialTheme.typography.bodySmall, color = MaterialTheme.colorScheme.onSurfaceVariant
            )
        }

        SectionCard {
            val entries = store.weights.entries.sortedBy { it.key }.takeLast(7)
            Row(Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.SpaceBetween) {
                Text("Weight", fontWeight = FontWeight.Bold)
                if (entries.isNotEmpty()) Text("${entries.last().value} kg", style = MaterialTheme.typography.bodySmall, color = Turmeric, fontWeight = FontWeight.Bold)
            }
            if (entries.isEmpty()) {
                Text("Log today’s weight in “You” (body weight field) to start the trend.",
                    style = MaterialTheme.typography.bodySmall, color = MaterialTheme.colorScheme.onSurfaceVariant)
            } else {
                val vals = entries.map { it.value }
                val mn = vals.min()
                val mx = vals.max()
                val range = mx - mn
                Row(Modifier.height(90.dp).fillMaxWidth(), horizontalArrangement = Arrangement.spacedBy(8.dp), verticalAlignment = Alignment.Bottom) {
                    entries.forEach { (_, v) ->
                        val frac = if (range > 0) 0.3f + ((v - mn) / range * 0.7).toFloat() else 0.62f
                        val animFrac by animateFloatAsState(frac, spring(dampingRatio = 0.8f, stiffness = 240f), label = "wBar")
                        Box(Modifier.weight(1f).height(max(10, (90 * animFrac).toInt()).dp)
                            .clip(RoundedCornerShape(topStart = 8.dp, topEnd = 8.dp))
                            .background(Color(0xFF63B7C9)))
                    }
                }
                val diff = kotlin.math.round((vals.last() - vals.first()) * 10) / 10.0
                Text("${entries.size} weigh-in(s) · ${if (diff > 0) "+" else ""}$diff kg since first log.",
                    style = MaterialTheme.typography.bodySmall, color = MaterialTheme.colorScheme.onSurfaceVariant)
            }
            Row(horizontalArrangement = Arrangement.spacedBy(10.dp), verticalAlignment = Alignment.CenterVertically) {
                OutlinedTextField(weightText, { weightText = it }, label = { Text("Weight (kg)") },
                    modifier = Modifier.weight(1f), singleLine = true,
                    keyboardOptions = KeyboardOptions(keyboardType = KeyboardType.Decimal))
                Button(onClick = {
                    val wv = weightText.toDoubleOrNull()
                    if (wv != null && wv > 0) {
                        store.weights[todayKey()] = wv; store.bodyWeight = wv; store.save()
                        toast(ctx, "Weight logged: $wv kg")
                    }
                }) { Text("Log") }
            }
        }

        SectionCard {
            val sleep7 = (6 downTo 0).map { off ->
                val s = store.sleep[dateKey(-off)]
                if (s == null) 0.0 else sleepMinutes(s.bed, s.wake) / 60.0
            }
            val loggedSleep = sleep7.filter { it > 0 }
            Row(Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.SpaceBetween) {
                Text("Sleep · last 7 nights", fontWeight = FontWeight.Bold)
                if (loggedSleep.isNotEmpty()) Text("avg ${"%.1f".format(loggedSleep.average())}h / night",
                    style = MaterialTheme.typography.bodySmall, color = MaterialTheme.colorScheme.onSurfaceVariant)
            }
            if (loggedSleep.isEmpty()) {
                Text("Log last night from the Today tab to start your rhythm.",
                    style = MaterialTheme.typography.bodySmall, color = MaterialTheme.colorScheme.onSurfaceVariant)
            } else {
                Row(Modifier.height(110.dp).fillMaxWidth(), horizontalArrangement = Arrangement.spacedBy(8.dp), verticalAlignment = Alignment.Bottom) {
                    sleep7.forEach { h ->
                        val animFrac by animateFloatAsState((h / 10).toFloat().coerceIn(0f, 1f), spring(dampingRatio = 0.8f, stiffness = 240f), label = "sleepBar")
                        Box(Modifier.weight(1f).height(max(8, (110 * animFrac).toInt()).dp)
                            .clip(RoundedCornerShape(topStart = 10.dp, topEnd = 10.dp))
                            .background(if (h > 0 && h < store.sleepGoalH - 1) Clay else Color(0xFF63B7C9)))
                    }
                }
                Text("${loggedSleep.size} of 7 nights logged · Best ${"%.1f".format(loggedSleep.max())}h · Goal ${store.sleepGoalH}h",
                    style = MaterialTheme.typography.bodySmall, color = MaterialTheme.colorScheme.onSurfaceVariant)
            }
        }

        SectionCard {
            val t = totalsOf(store.logsOn(todayKey()))
            Text("Today’s balance", fontWeight = FontWeight.Bold)
            if (t.kcal <= 0.0) {
                Text("Nothing logged yet today — your protein, fibre, sugar and sodium balance will appear here as you eat.",
                    style = MaterialTheme.typography.bodyMedium, color = MaterialTheme.colorScheme.onSurfaceVariant)
            } else {
                Text("${fmt(t.kcal)} kcal today · ${fmt(t.sodium)} mg sodium", style = MaterialTheme.typography.bodySmall, color = Turmeric)
                MacroBar("Protein", t.p, (store.goal * 0.18 / 4).roundToInt(), "g", Leaf)
                MacroBar("Carbs", t.c, (store.goal * 0.5 / 4).roundToInt(), "g", Turmeric)
                MacroBar("Fat", t.f, (store.goal * 0.32 / 9).roundToInt(), "g", Clay)
                MacroBar("Fibre", t.fibre, 28, "g", Color(0xFF63B7C9))
                MacroBar("Sugar", t.sugar, 50, "g", Clay)
            }
        }

        AchievementsCard(store)
        Spacer(Modifier.height(8.dp))
    }
}

@Composable
private fun AchievementsCard(store: Store) {
    val streak = streakDays(store)
    val allDays = store.logs.groupBy { it.date }.values.toList()
    val totalItems = store.logs.size
    val proteinGoal = (store.goal * 0.18 / 4).roundToInt()
    val proteinDay = allDays.any { totalsOf(it).p >= proteinGoal }
    val hydrationDay = store.water.values.any { it >= store.waterGoal }
    val sleepDay = store.sleep.values.any { sleepMinutes(it.bed, it.wake) >= store.sleepGoalH * 60 }
    val fastDone = store.fastLog.any { it.first >= it.second }
    var within = 0
    for (off in 6 downTo 0) {
        val v = totalsOf(store.logsOn(dateKey(-off))).kcal
        if (v > 0 && v <= store.goal * 1.08) within++
    }
    val defs = listOf(
        arrayOf("✦", "First Steps", "Log your first food", totalItems >= 1),
        arrayOf("●", "3-Day Streak", "Log 3 days in a row", streak >= 3),
        arrayOf("◆", "7-Day Streak", "A full week, every day", streak >= 7),
        arrayOf("▲", "Protein Day", "Hit your protein target", proteinDay),
        arrayOf("⬢", "Balanced Week", "4 of 7 days in goal range", within >= 4),
        arrayOf("◉", "Hydration Hero", "Hit your water goal", hydrationDay),
        arrayOf("☾", "Sound Sleeper", "Sleep your goal hours", sleepDay),
        arrayOf("◎", "Fast Finisher", "Complete a full fast", fastDone),
        arrayOf("✚", "Recipe Creator", "Add your own food", store.customFoods.isNotEmpty()),
        arrayOf("⬣", "Trend Spotter", "Log your weight", store.weights.isNotEmpty()),
        arrayOf("✚", "50 Items Logged", "50 foods tracked all-time", totalItems >= 50),
        arrayOf("★", "Century Club", "100 foods tracked all-time", totalItems >= 100)
    )
    SectionCard {
        Row(Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.SpaceBetween) {
            Text("Achievements", fontWeight = FontWeight.Bold)
            Text("${defs.count { it[3] as Boolean }} / ${defs.size} unlocked",
                style = MaterialTheme.typography.bodySmall, color = MaterialTheme.colorScheme.onSurfaceVariant)
        }
        defs.chunked(3).forEach { row ->
            Row(horizontalArrangement = Arrangement.spacedBy(8.dp), modifier = Modifier.fillMaxWidth()) {
                row.forEach { d ->
                    val ok = d[3] as Boolean
                    Surface(
                        shape = RoundedCornerShape(16.dp),
                        color = MaterialTheme.colorScheme.surfaceVariant,
                        modifier = Modifier.weight(1f).then(if (ok) Modifier else Modifier)
                    ) {
                        Column(Modifier.padding(10.dp).then(if (ok) Modifier else Modifier), horizontalAlignment = Alignment.CenterHorizontally) {
                            Box(
                                Modifier.size(34.dp).clip(CircleShape)
                                    .background(if (ok) Leaf else MaterialTheme.colorScheme.surface),
                                contentAlignment = Alignment.Center
                            ) { Text(d[0] as String, color = if (ok) Color.White else MaterialTheme.colorScheme.onSurfaceVariant, fontSize = 15.sp) }
                            Spacer(Modifier.height(6.dp))
                            Text(d[1] as String, fontSize = 11.sp, fontWeight = FontWeight.Bold, maxLines = 2)
                            Text(d[2] as String, fontSize = 9.sp, color = MaterialTheme.colorScheme.onSurfaceVariant, maxLines = 2)
                        }
                    }
                }
                repeat(3 - row.size) { Spacer(Modifier.weight(1f)) }
            }
        }
    }
}

@Composable
private fun StepperRow(label: String, sub: String, value: String, onMinus: () -> Unit, onPlus: () -> Unit) {
    Row(Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.spacedBy(12.dp), verticalAlignment = Alignment.CenterVertically) {
        Column(Modifier.weight(1f)) {
            Text(label, fontWeight = FontWeight.SemiBold, maxLines = 1, overflow = TextOverflow.Ellipsis)
            Text(sub, style = MaterialTheme.typography.bodySmall, color = MaterialTheme.colorScheme.onSurfaceVariant, maxLines = 1, overflow = TextOverflow.Ellipsis)
        }
        Row(verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(10.dp)) {
            StepperButton("−", onMinus)
            Text(value, fontWeight = FontWeight.Bold, fontSize = 17.sp, modifier = Modifier.width(56.dp), textAlign = androidx.compose.ui.text.style.TextAlign.Center)
            StepperButton("+", onPlus)
        }
    }
}

@Composable
private fun StepperButton(symbol: String, onClick: () -> Unit) {
    Box(
        Modifier.size(42.dp).clip(CircleShape)
            .border(1.dp, Color.White.copy(alpha = 0.28f), CircleShape)
            .background(Color.White.copy(alpha = 0.08f))
            .clickable { onClick() },
        contentAlignment = Alignment.Center
    ) {
        Text(symbol, fontSize = 20.sp, fontWeight = FontWeight.Bold, color = Cream)
    }
}

@Composable
private fun YouScreen(store: Store, refresh: () -> Unit) {
    val ctx = LocalContext.current
    val scope = rememberCoroutineScope()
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

    var updStatus by remember {
        mutableStateOf(
            if (store.lastUpdateCheck > 0)
                "KCAL v$APP_VERSION · checked " + SimpleDateFormat("d MMM", Locale("en", "IN")).format(java.util.Date(store.lastUpdateCheck))
            else "You're on KCAL v$APP_VERSION"
        )
    }
    var updBox by remember { mutableStateOf(false) }
    var updNotes by remember { mutableStateOf("") }
    var updUrl by remember { mutableStateOf("") }
    var updBtnText by remember { mutableStateOf("Download update") }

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
        Modifier.fillMaxSize().verticalScroll(rememberScrollState()).padding(16.dp),
        verticalArrangement = Arrangement.spacedBy(12.dp)
    ) {
        Text("പ്രൊഫൈൽ", color = Turmeric, fontSize = 11.sp, fontWeight = FontWeight.Bold)
        Text("You", style = MaterialTheme.typography.headlineLarge)
        Text("Your data never leaves this phone.", color = MaterialTheme.colorScheme.onSurfaceVariant)

        SectionCard {
            OutlinedTextField(name, { name = it; store.name = it; store.save() },
                label = { Text("Your name") }, modifier = Modifier.fillMaxWidth(), singleLine = true)
            StepperRow("Daily goal", "kcal / day", fmtI(goal),
                { goal = max(1200, goal - 100); store.goal = goal; store.save(); refresh() },
                { goal = minOf(3500, goal + 100); store.goal = goal; store.save(); refresh() })
            StepperRow("Water goal", "glasses / day · 1 glass = $glassMl ml", "$waterGoal",
                { waterGoal = max(3, waterGoal - 1); store.waterGoal = waterGoal; store.save(); refresh() },
                { waterGoal = minOf(14, waterGoal + 1); store.waterGoal = waterGoal; store.save(); refresh() })
            StepperRow("Water glass size", "ml per glass", "$glassMl",
                { glassMl = max(150, glassMl - 50); store.glassMl = glassMl; store.save(); refresh() },
                { glassMl = minOf(400, glassMl + 50); store.glassMl = glassMl; store.save(); refresh() })
            StepperRow("Sleep goal", "hours / night", "$sleepGoal",
                { sleepGoal = max(5, sleepGoal - 1); store.sleepGoalH = sleepGoal; store.save(); refresh() },
                { sleepGoal = minOf(11, sleepGoal + 1); store.sleepGoalH = sleepGoal; store.save(); refresh() })
            Row(Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.SpaceBetween, verticalAlignment = Alignment.CenterVertically) {
                Column {
                    Text("App updates", fontWeight = FontWeight.SemiBold)
                    Text(updStatus, style = MaterialTheme.typography.bodySmall, color = MaterialTheme.colorScheme.onSurfaceVariant)
                }
                Button(onClick = {
                    updStatus = "Checking GitHub…"
                    scope.launch {
                        try {
                            val result = withContext(Dispatchers.IO) {
                                val conn = URL("https://api.github.com/repos/JohnyOhnedev/KCAL/releases/latest")
                                    .openConnection() as HttpURLConnection
                                conn.setRequestProperty("Accept", "application/vnd.github+json")
                                val code = conn.responseCode
                                if (code != 200) throw RuntimeException("http $code")
                                conn.inputStream.bufferedReader().readText()
                            }
                            store.lastUpdateCheck = System.currentTimeMillis(); store.save()
                            val tag = Regex("\"tag_name\"\\s*:\\s*\"v?([^\"]+)\"").find(result)?.groupValues?.get(1) ?: ""
                            fun cmp(a: String, b: String): Int {
                                val pa = a.split(".").map { it.toIntOrNull() ?: 0 }
                                val pb = b.split(".").map { it.toIntOrNull() ?: 0 }
                                for (i in 0 until max(pa.size, pb.size)) {
                                    val d = (pa.getOrElse(i) { 0 }) - (pb.getOrElse(i) { 0 })
                                    if (d != 0) return if (d > 0) 1 else -1
                                }
                                return 0
                            }
                            if (tag.isNotEmpty() && cmp(tag, APP_VERSION) > 0) {
                                val apkUrl = Regex("\"browser_download_url\"\\s*:\\s*\"([^\"]+\\.apk)\"").find(result)?.groupValues?.get(1) ?: ""
                                updNotes = "v$tag is available."
                                updUrl = apkUrl.ifBlank { "https://github.com/JohnyOhnedev/KCAL/releases/latest" }
                                updBtnText = if (apkUrl.isNotBlank()) "Download KCAL v$tag (.apk)" else "Open release page"
                                updBox = true
                                updStatus = "Update available: v$tag (you have v$APP_VERSION)"
                            } else {
                                updBox = false
                                updStatus = "You're up to date (KCAL v$APP_VERSION)"
                                toast(ctx, "You're on the latest version")
                            }
                        } catch (e: Exception) {
                            store.lastUpdateCheck = System.currentTimeMillis(); store.save()
                            updStatus = "Couldn't auto-check (private repo) — you're on v$APP_VERSION"
                            updNotes = "This repo is private, so the in-app check can't read it without a GitHub login. Tap below to open the releases page in your signed-in browser."
                            updUrl = "https://github.com/JohnyOhnedev/KCAL/releases/latest"
                            updBtnText = "Open releases page"
                            updBox = true
                        }
                    }
                }) { Text("Check") }
            }
            if (updBox) {
                Text(updNotes, style = MaterialTheme.typography.bodySmall, color = MaterialTheme.colorScheme.onSurfaceVariant)
                Button(onClick = {
                    try { ctx.startActivity(Intent(Intent.ACTION_VIEW, Uri.parse(updUrl))) } catch (e: Exception) { }
                }, modifier = Modifier.fillMaxWidth()) { Text(updBtnText) }
            }
        }

        SectionCard {
            Column {
                Text("Your body, your calories", fontWeight = FontWeight.Bold, style = MaterialTheme.typography.titleMedium)
                Text("Mifflin-St Jeor · BMR & TDEE calculator", style = MaterialTheme.typography.bodySmall, color = MaterialTheme.colorScheme.onSurfaceVariant)
            }
            Row(horizontalArrangement = Arrangement.spacedBy(8.dp), verticalAlignment = Alignment.CenterVertically) {
                Text("Sex", style = MaterialTheme.typography.bodySmall, fontWeight = FontWeight.Bold)
                FilterChip(selected = sex == "male", onClick = { sex = "male"; persistBody() }, label = { Text("Male") })
                FilterChip(selected = sex == "female", onClick = { sex = "female"; persistBody() }, label = { Text("Female") })
            }
            Row(horizontalArrangement = Arrangement.spacedBy(10.dp)) {
                OutlinedTextField(ageText, { ageText = it; persistBody() }, label = { Text("Age") }, modifier = Modifier.weight(1f), singleLine = true,
                    keyboardOptions = KeyboardOptions(keyboardType = KeyboardType.Number))
                OutlinedTextField(heightText, { heightText = it; persistBody() }, label = { Text("Height cm") }, modifier = Modifier.weight(1f), singleLine = true,
                    keyboardOptions = KeyboardOptions(keyboardType = KeyboardType.Number))
                OutlinedTextField(weightText, { weightText = it; persistBody() }, label = { Text("Weight kg") }, modifier = Modifier.weight(1f), singleLine = true,
                    keyboardOptions = KeyboardOptions(keyboardType = KeyboardType.Decimal))
            }
            OutlinedTextField(targetText, { targetText = it; persistBody() }, label = { Text("Target weight (kg)") },
                modifier = Modifier.fillMaxWidth(0.66f), singleLine = true,
                keyboardOptions = KeyboardOptions(keyboardType = KeyboardType.Decimal))
            Text("Activity", style = MaterialTheme.typography.bodySmall, fontWeight = FontWeight.Bold)
            Row(Modifier.horizontalScroll(rememberScrollState()), horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                listOf(1.2f to "Sedentary", 1.375f to "Light", 1.55f to "Moderate", 1.725f to "Active", 1.9f to "Athlete").forEach { (mult, label) ->
                    FilterChip(selected = activity == mult, onClick = { activity = mult; persistBody() }, label = { Text(label) })
                }
            }
            Text("Goal", style = MaterialTheme.typography.bodySmall, fontWeight = FontWeight.Bold)
            Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                listOf("cut" to "Cut ↓", "maintain" to "Maintain", "bulk" to "Bulk ↑").forEach { (g, label) ->
                    FilterChip(selected = goalKind == g, onClick = { goalKind = g; persistBody() }, label = { Text(label) })
                }
            }
            Text("Pace", style = MaterialTheme.typography.bodySmall, fontWeight = FontWeight.Bold)
            Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                listOf(250 to "Gentle · 250", 500 to "Standard · 500", 750 to "Aggressive · 750").forEach { (pce, label) ->
                    FilterChip(selected = pace == pce, onClick = { pace = pce; persistBody() }, label = { Text(label) })
                }
            }
            val tiles = listOf(
                "BMR · resting" to fmtI(plan.bmr),
                "Maintenance" to fmtI(plan.tdee),
                "Your target" to fmtI(plan.target),
                "Protein / day" to "${plan.protein} g",
                "To cut" to "${fmtI(plan.cut)} kcal",
                "To bulk" to "${fmtI(plan.bulk)} kcal"
            )
            tiles.chunked(3).forEach { row ->
                Row(horizontalArrangement = Arrangement.spacedBy(8.dp), modifier = Modifier.fillMaxWidth()) {
                    row.forEach { (label, value) ->
                        Surface(shape = RoundedCornerShape(14.dp), color = MaterialTheme.colorScheme.surfaceVariant, modifier = Modifier.weight(1f)) {
                            Column(Modifier.padding(8.dp), horizontalAlignment = Alignment.CenterHorizontally) {
                                Text(value, fontWeight = FontWeight.Bold, fontSize = 14.sp, maxLines = 1, overflow = TextOverflow.Ellipsis)
                                Text(label.uppercase(), fontSize = 8.sp, color = MaterialTheme.colorScheme.onSurfaceVariant, maxLines = 1, overflow = TextOverflow.Ellipsis)
                            }
                        }
                    }
                }
            }
            Surface(shape = RoundedCornerShape(14.dp), color = MaterialTheme.colorScheme.surfaceVariant, modifier = Modifier.fillMaxWidth()) {
                Column(Modifier.padding(10.dp), horizontalAlignment = Alignment.CenterHorizontally) {
                    Text("${(plan.waterMl / 1000.0).toString().take(4)} L · ${plan.glasses} glasses", fontWeight = FontWeight.Bold)
                    Text("RECOMMENDED WATER / DAY · 35 ML PER KG", fontSize = 9.sp, color = MaterialTheme.colorScheme.onSurfaceVariant)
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
                style = MaterialTheme.typography.bodySmall, color = MaterialTheme.colorScheme.onSurfaceVariant
            )
            Row(horizontalArrangement = Arrangement.spacedBy(10.dp)) {
                Button(onClick = {
                    store.goal = plan.target; store.waterGoal = plan.glasses
                    goal = plan.target; waterGoal = plan.glasses
                    persistBody(); refresh()
                    toast(ctx, "Goal: ${fmtI(plan.target)} kcal · Water: ${plan.glasses} glasses")
                }, modifier = Modifier.weight(1f)) { Text("Use recommended") }
                OutlinedButton(onClick = {
                    val wv = weightText.toDoubleOrNull()
                    if (wv != null && wv > 0) {
                        store.weights[todayKey()] = wv; store.bodyWeight = wv; store.save(); refresh()
                        toast(ctx, "Weight logged: $wv kg")
                    }
                }, modifier = Modifier.weight(1f)) { Text("Save today's weight") }
            }
        }

        SectionCard {
            Text("Why KCAL exists", fontWeight = FontWeight.Bold)
            Text("Most calorie apps don’t know what kozhukatta is, and charge you to find out. KCAL was built the other way: food first, honest values, and free — forever. No accounts, no paywalls.",
                style = MaterialTheme.typography.bodyMedium, color = MaterialTheme.colorScheme.onSurfaceVariant)
            Text("Accuracy note: no app can know your exact calories — home cooking varies by oil and portion, easily ±15%. Weigh food in grams for the closest tracking.",
                style = MaterialTheme.typography.bodySmall, color = MaterialTheme.colorScheme.onSurfaceVariant)
        }

        Row(horizontalArrangement = Arrangement.spacedBy(10.dp)) {
            OutlinedButton(onClick = {
                val intent = Intent(Intent.ACTION_SEND).apply {
                    type = "text/plain"
                    putExtra(Intent.EXTRA_SUBJECT, "KCAL backup")
                    putExtra(Intent.EXTRA_TEXT, store.exportJson())
                }
                ctx.startActivity(Intent.createChooser(intent, "Export KCAL data"))
            }, modifier = Modifier.weight(1f)) { Text("Export my data") }
            OutlinedButton(onClick = {
                store.logs.removeAll { it.date == todayKey() }
                store.water.remove(todayKey()); store.save(); refresh()
                toast(ctx, "Today cleared — fresh start")
            }, modifier = Modifier.weight(1f)) { Text("Reset today’s log", color = MaterialTheme.colorScheme.error) }
        }
        Text("സ്വന്തം വീടിന്റെ ഭക്ഷണം · Food from your own home",
            Modifier.fillMaxWidth(), style = MaterialTheme.typography.bodySmall,
            color = MaterialTheme.colorScheme.onSurfaceVariant, textAlign = androidx.compose.ui.text.style.TextAlign.Center)
        Spacer(Modifier.height(8.dp))
    }
}
