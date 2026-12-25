package com.johnyohnedev.kcal

import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.SystemBarStyle
import androidx.activity.compose.setContent
import androidx.activity.enableEdgeToEdge
import androidx.compose.animation.AnimatedContent
import androidx.compose.animation.AnimatedVisibility
import androidx.compose.animation.animateColorAsState
import androidx.compose.animation.core.Animatable
import androidx.compose.animation.core.FastOutLinearInEasing
import androidx.compose.animation.core.FastOutSlowInEasing
import androidx.compose.animation.core.LinearOutSlowInEasing
import androidx.compose.animation.core.animateFloatAsState
import androidx.compose.animation.core.spring
import androidx.compose.animation.core.tween
import androidx.compose.animation.fadeIn
import androidx.compose.animation.fadeOut
import androidx.compose.animation.slideInHorizontally
import androidx.compose.animation.slideInVertically
import androidx.compose.animation.slideOutHorizontally
import androidx.compose.animation.slideOutVertically
import androidx.compose.animation.togetherWith
import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.horizontalScroll
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.BoxWithConstraints
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.navigationBarsPadding
import androidx.compose.foundation.layout.offset
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.statusBarsPadding
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.lazy.LazyRow
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.verticalScroll
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.Add
import androidx.compose.material.icons.filled.Close
import androidx.compose.material.icons.filled.DateRange
import androidx.compose.material.icons.filled.Home
import androidx.compose.material.icons.filled.Person
import androidx.compose.material.icons.filled.Refresh
import androidx.compose.material.icons.filled.Search
import androidx.compose.material3.Icon
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.material3.darkColorScheme
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.mutableLongStateOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.runtime.saveable.rememberSaveableStateHolder
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.draw.shadow
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.hapticfeedback.HapticFeedbackType
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.platform.LocalHapticFeedback
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.input.KeyboardType
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.IntOffset
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import kotlinx.coroutines.delay
import kotlinx.coroutines.launch
import java.text.SimpleDateFormat
import java.util.Calendar
import java.util.Locale
import kotlin.math.abs
import kotlin.math.max
import kotlin.math.roundToInt

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        enableEdgeToEdge(
            statusBarStyle = SystemBarStyle.dark(android.graphics.Color.TRANSPARENT),
            navigationBarStyle = SystemBarStyle.dark(android.graphics.Color.TRANSPARENT)
        )
        val store = Store(this)
        ActivePalette = paletteFor(store.theme)
        setContent {
            MaterialTheme(
                typography = KcalTypography,
                colorScheme = darkColorScheme(
                    primary = Leaf, onPrimary = Color(0xFF04150B),
                    secondary = Turmeric, onSecondary = Color(0xFF221704),
                    background = Ink, onBackground = Cream,
                    surface = InkRaised, onSurface = Cream,
                    surfaceVariant = Color(0xFF15171C), onSurfaceVariant = Muted,
                    secondaryContainer = Color(0xFF3A2C10), onSecondaryContainer = Cream,
                    primaryContainer = Color(0xFF16241C), onPrimaryContainer = Cream,
                    surfaceContainer = Color(0xFF0E0F12), surfaceContainerLow = Color(0xFF0A0B0D),
                    surfaceContainerHigh = Color(0xFF14161A), surfaceContainerHighest = Color(0xFF1A1C21),
                    tertiary = Turmeric, error = Clay, onError = Ink
                )
            ) { KcalApp(store) }
        }
    }
}

@Composable
fun KcalApp(store: Store) {
    val ctx = LocalContext.current
    var screen by remember { mutableIntStateOf(0) }
    var version by remember { mutableIntStateOf(0) }
    val refresh: () -> Unit = { version++ }
    var addFood by remember { mutableStateOf<Food?>(null) }
    var showCustom by remember { mutableStateOf(false) }
    var editFood by remember { mutableStateOf<Food?>(null) }
    val updater = remember { UpdateController(ctx) }
    val scope = rememberCoroutineScope()
    val screenStates = rememberSaveableStateHolder()

    // Soft wash over the screen when the theme changes, so the colour swap glides instead of snapping.
    val wash = remember { Animatable(0f) }
    var seenPalette by remember { mutableStateOf(ActivePalette) }
    LaunchedEffect(ActivePalette) {
        if (ActivePalette != seenPalette) {
            seenPalette = ActivePalette
            wash.snapTo(0.4f)
            wash.animateTo(0f, tween(420, easing = FastOutSlowInEasing))
        }
    }

    // Keep status/navigation bar icons readable in every theme.
    LaunchedEffect(ActivePalette) {
        val activity = ctx as? android.app.Activity ?: return@LaunchedEffect
        val controller = androidx.core.view.WindowCompat.getInsetsController(activity.window, activity.window.decorView)
        controller.isAppearanceLightStatusBars = ActivePalette.isLight
        controller.isAppearanceLightNavigationBars = ActivePalette.isLight
    }

    // Silent update check at most twice a day — banner appears if something new is published
    LaunchedEffect(Unit) {
        if (System.currentTimeMillis() - store.lastUpdateCheck > 12 * 3600 * 1000L) {
            val found = updater.check(APP_VERSION)
            store.lastUpdateCheck = updater.lastChecked
            store.save()
            if (found) scope.launch { /* banner shows via state */ }
        }
    }

    Box(Modifier.fillMaxSize().background(Ink)) {
        AmbientBackground()
        AnimatedContent(
            targetState = screen,
            transitionSpec = {
                val forward = targetState > initialState
                // Outgoing screen leaves quickly; incoming screen fades/slides in once it's almost gone.
                // No long cross-fade, so two screens never ghost over each other.
                // 120Hz shared-axis feel: content starts moving on frame 1, exits fast,
                // 300ms total so taps feel instant while still clearly directional.
                val enter = fadeIn(tween(210, easing = FastOutSlowInEasing)) +
                    slideInHorizontally(tween(300, easing = FastOutSlowInEasing)) { full ->
                        if (forward) full / 14 else -full / 14
                    }
                val exit = fadeOut(tween(110, easing = FastOutLinearInEasing)) +
                    slideOutHorizontally(tween(170, easing = FastOutSlowInEasing)) { full ->
                        if (forward) -full / 36 else full / 36
                    }
                enter togetherWith exit
            },
            modifier = Modifier.fillMaxSize(),
            label = "screen"
        ) { target ->
            screenStates.SaveableStateProvider(target) {
                Box(Modifier.fillMaxSize().statusBarsPadding()) {
                    when (target) {
                        0 -> TodayScreen(store, refresh, version, { screen = 1 }, { addFood = it }, { screen = 3 })
                        1 -> FoodsScreen(store, refresh, { addFood = it }, { editFood = null; showCustom = true })
                        2 -> ProgressScreen(store, version)
                        else -> YouScreen(store, updater, refresh)
                    }
                }
            }
        }

        // Floating player-style stack: update banner + live daily pill + pill tab bar
        Column(
            Modifier.align(Alignment.BottomCenter).fillMaxWidth().navigationBarsPadding()
                .padding(horizontal = 12.dp).padding(bottom = 8.dp),
            horizontalAlignment = Alignment.CenterHorizontally,
            verticalArrangement = Arrangement.spacedBy(8.dp)
        ) {
            val info = updater.info
            AnimatedVisibility(
                visible = info != null && (updater.status == UpdateStatus.AVAILABLE || updater.status == UpdateStatus.DOWNLOADING),
                enter = slideInVertically(spring(dampingRatio = 0.82f, stiffness = 420f)) { it } + fadeIn(tween(200)),
                exit = slideOutVertically(tween(160)) { it } + fadeOut(tween(120))
            ) {
                val label = when (updater.status) {
                    UpdateStatus.DOWNLOADING -> "Downloading KCAL v${info?.version} · ${(updater.progress * 100).roundToInt()}%"
                    else -> "KCAL v${info?.version} is available · Tap to update"
                }
                Row(
                    Modifier.clip(CircleShape).pressable { screen = 3 }.background(Turmeric)
                        .padding(horizontal = 16.dp, vertical = 9.dp),
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.spacedBy(7.dp)
                ) {
                    Icon(Icons.Filled.Refresh, contentDescription = null, tint = Ink, modifier = Modifier.size(15.dp))
                    Text(label, color = Ink, fontWeight = FontWeight.ExtraBold, fontSize = 12.5.sp, maxLines = 1)
                }
            }
            AnimatedVisibility(
                visible = screen != 0,
                enter = slideInVertically(spring(dampingRatio = 0.82f, stiffness = 420f)) { it / 3 } + fadeIn(tween(180)),
                exit = slideOutVertically(tween(150)) { it / 3 } + fadeOut(tween(120))
            ) {
                MiniTodayBar(store, version) { screen = 1 }
            }
            GlassNavBar(screen) { screen = it }
        }
        Box(
            Modifier.matchParentSize().graphicsLayer { alpha = wash.value }.background(Ink)
        )
        // Fast in-app theme notice: replaced at once on every tap, so old theme names never linger.
        val notice = ThemeNotice
        var noticeName by remember { mutableStateOf("") }
        LaunchedEffect(notice) {
            if (notice != null) {
                noticeName = notice.name
                delay(900)
                if (ThemeNotice == notice) ThemeNotice = null
            }
        }
        AnimatedVisibility(
            visible = notice != null,
            modifier = Modifier.align(Alignment.BottomCenter).navigationBarsPadding().padding(bottom = 108.dp),
            enter = fadeIn(tween(90)),
            exit = fadeOut(tween(180))
        ) {
            Row(
                Modifier.clip(CircleShape).background(InkRaised).border(1.dp, Hairline, CircleShape)
                    .padding(horizontal = 16.dp, vertical = 8.dp),
                verticalAlignment = Alignment.CenterVertically,
                horizontalArrangement = Arrangement.spacedBy(7.dp)
            ) {
                Box(Modifier.size(12.dp).clip(CircleShape).background(Brush.linearGradient(listOf(ActivePalette.ink, Turmeric, Leaf))))
                Text("$noticeName theme", color = Cream, fontWeight = FontWeight.SemiBold, fontSize = 13.sp)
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

@Composable
fun AmbientBackground() {
    // Static layered glow: same depth in every theme, zero per-frame relayout/draw cost.
    val light = ActivePalette.isLight
    val top by animateColorAsState(if (light) Color(0xFFFDF8EE) else Color(0xFF090A0D), tween(450, easing = FastOutSlowInEasing), label = "ambientTop")
    val mid by animateColorAsState(Ink, tween(450, easing = FastOutSlowInEasing), label = "ambientInk")
    val bottom by animateColorAsState(if (light) Color(0xFFF1E7D6) else Color(0xFF000000), tween(450, easing = FastOutSlowInEasing), label = "ambientBottom")
    val tur by animateColorAsState(Turmeric, tween(450, easing = FastOutSlowInEasing), label = "ambientTurmeric")
    val wat by animateColorAsState(Water, tween(450, easing = FastOutSlowInEasing), label = "ambientWater")
    val glow = if (light) 0.5f else 1f
    Box(Modifier.fillMaxSize().background(Brush.verticalGradient(listOf(top, mid, bottom)))) {
        Box(
            Modifier.size(420.dp).align(Alignment.TopStart).offset(x = (-140).dp, y = (-178).dp)
                .clip(CircleShape)
                .background(Brush.radialGradient(listOf(Color(0xFF5B6CFF).copy(alpha = 0.16f * glow), Color.Transparent)))
        )
        Box(
            Modifier.size(320.dp).align(Alignment.TopEnd).offset(x = 72.dp, y = (-80).dp)
                .clip(CircleShape)
                .background(Brush.radialGradient(listOf(tur.copy(alpha = 0.11f * glow), Color.Transparent)))
        )
        Box(
            Modifier.size(380.dp).align(Alignment.BottomStart).offset(x = (-115).dp, y = 52.dp)
                .clip(CircleShape)
                .background(Brush.radialGradient(listOf(Color(0xFFD9778A).copy(alpha = 0.10f * glow), Color.Transparent)))
        )
        Box(
            Modifier.size(310.dp).align(Alignment.BottomEnd).offset(x = 72.dp, y = 22.dp)
                .clip(CircleShape)
                .background(Brush.radialGradient(listOf(wat.copy(alpha = 0.13f * glow), Color.Transparent)))
        )
        Box(
            Modifier.size(280.dp).align(Alignment.Center).offset(y = (-230).dp)
                .clip(CircleShape)
                .background(Brush.radialGradient(listOf(Color.White.copy(alpha = 0.045f * glow), Color.Transparent)))
        )
    }
}

@Composable
private fun GlassNavBar(current: Int, onSelect: (Int) -> Unit) {
    val haptics = LocalHapticFeedback.current
    val items = listOf(
        Triple(Icons.Filled.Home, "Today", 0),
        Triple(Icons.Filled.Search, "Foods", 1),
        Triple(Icons.Filled.DateRange, "Progress", 2),
        Triple(Icons.Filled.Person, "You", 3)
    )
    val shape = RoundedCornerShape(34.dp)
    Box(
        Modifier.fillMaxWidth().shadow(20.dp, shape, clip = false)
            .glass(shape, tint = InkGlass, tintAlpha = 0.82f, sheen = 0.09f, topBorder = 0.24f, bottomBorder = 0.06f)
    ) {
        BoxWithConstraints(Modifier.fillMaxWidth().padding(6.dp)) {
            val slotWidth = maxWidth / items.size
            // Fluid droplet indicator — glides with spring overshoot and stretches with its own velocity
            val indicator = remember { Animatable(current.toFloat()) }
            LaunchedEffect(current) {
                indicator.animateTo(
                    targetValue = current.toFloat(),
                    animationSpec = spring(dampingRatio = 0.8f, stiffness = 420f, visibilityThreshold = 0.001f)
                )
            }
            Box(
                Modifier
                    .width(slotWidth)
                    .height(48.dp)
                    // Move in the draw phase only — no relayout per frame.
                    .graphicsLayer {
                        translationX = slotWidth.toPx() * indicator.value
                        val v = abs(indicator.velocity)
                        val stretch = (v * 0.022f).coerceIn(0f, 0.18f)
                        scaleX = 1f + stretch
                        scaleY = 1f - stretch * 0.16f
                    }
                    .shadow(12.dp, CircleShape, clip = false, ambientColor = Water, spotColor = Water)
                    .clip(CircleShape)
                    .background(
                        if (ActivePalette.isLight)
                            Brush.verticalGradient(listOf(Color(0xFF3A9A6B), Color(0xFF2E7D52), Color(0xFF1F5C3B)))
                        else
                            Brush.verticalGradient(listOf(Color(0xFFF8FBFD), Color(0xFFD6E2ED), Color(0xFFB9CBDB)))
                    )
                    .border(1.dp, Brush.verticalGradient(listOf(Color.White.copy(alpha = 0.95f), Color.White.copy(alpha = 0.18f))), CircleShape)
            ) {
                Box(
                    Modifier.align(Alignment.TopCenter).padding(top = 4.dp).fillMaxWidth(0.56f).height(9.dp)
                        .clip(CircleShape)
                        .background(Brush.verticalGradient(listOf(Color.White.copy(alpha = 0.85f), Color.Transparent)))
                )
            }
            Row(Modifier.fillMaxWidth()) {
                items.forEach { (icon, label, idx) ->
                    val selected = current == idx
                    val fg by androidx.compose.animation.animateColorAsState(
                        if (selected) (if (ActivePalette.isLight) Color.White else Color(0xFF0A1218)) else Muted,
                        spring(dampingRatio = 0.8f, stiffness = 320f), label = "navFg"
                    )
                    val sc by animateFloatAsState(
                        if (selected) 1.02f else 0.92f,
                        spring(dampingRatio = 0.5f, stiffness = 420f), label = "navScale"
                    )
                    Column(
                        Modifier.weight(1f).height(48.dp).clip(CircleShape)
                            .pressable { if (!selected) { haptics.performHapticFeedback(HapticFeedbackType.TextHandleMove); onSelect(idx) } }
                            .graphicsLayer { scaleX = sc; scaleY = sc },
                        horizontalAlignment = Alignment.CenterHorizontally,
                        verticalArrangement = Arrangement.Center
                    ) {
                        Icon(icon, contentDescription = label, tint = fg, modifier = Modifier.size(21.dp))
                        Spacer(Modifier.height(2.dp))
                        Text(label, color = fg, fontSize = 10.sp, fontWeight = FontWeight.Bold, maxLines = 1)
                    }
                }
            }
        }
    }
}

@Composable
private fun MiniTodayBar(store: Store, version: Int, onLogFood: () -> Unit) {
    // version is bumped by refresh() after every store mutation — reading it here keeps this bar in sync
    val logs = remember(version) { store.logsOn(todayKey()) }
    val eaten = totalsOf(logs).kcal.roundToInt()
    val remaining = max(0, store.goal - eaten)
    val over = eaten > store.goal
    val frac = if (store.goal > 0) (eaten.toFloat() / store.goal) else 0f
    val shape = RoundedCornerShape(99.dp)
    Box(
        Modifier.fillMaxWidth().shadow(14.dp, shape, clip = false)
            .glass(shape, tint = InkGlass, tintAlpha = 0.82f, sheen = 0.07f, topBorder = 0.20f, bottomBorder = 0.05f)
    ) {
        Row(
            Modifier.fillMaxWidth().padding(start = 10.dp, end = 8.dp, top = 8.dp, bottom = 8.dp),
            verticalAlignment = Alignment.CenterVertically,
            horizontalArrangement = Arrangement.spacedBy(11.dp)
        ) {
            KcalRing(frac, 40, 4f, if (over) Clay else Turmeric) {
                Box(Modifier.size(9.dp).clip(CircleShape).background(if (over) Clay else if (frac >= 1f) Leaf else Turmeric))
            }
            Column(Modifier.weight(1f)) {
                Text(
                    if (over) "${fmtI(eaten - store.goal)} kcal over" else "${fmtI(remaining)} kcal left",
                    fontWeight = FontWeight.ExtraBold, fontSize = 13.5.sp, color = if (over) Clay else Cream,
                    maxLines = 1, overflow = TextOverflow.Ellipsis
                )
                Text("${fmtI(eaten)} eaten · ${fmtI(store.goal)} goal", fontSize = 11.sp, color = Muted, maxLines = 1, overflow = TextOverflow.Ellipsis)
            }
            PrimaryPill("Log", Icons.Filled.Add, onClick = onLogFood, bg = Cream, fg = Ink, height = 36, fontSize = 13)
        }
    }
}

fun streakDays(store: Store): Int {
    var n = 0
    var offset = if (store.logsOn(todayKey()).isEmpty()) -1 else 0
    while (store.logsOn(dateKey(offset)).isNotEmpty()) { n++; offset-- }
    return n
}

@Composable
private fun HeroStat(label: String, value: String) {
    Column {
        Text(label, fontSize = 9.5.sp, fontWeight = FontWeight.Bold, color = Cream.copy(alpha = 0.62f), letterSpacing = 1.sp)
        Text(value, fontSize = 17.sp, fontWeight = FontWeight.ExtraBold, color = Cream)
    }
}

@Composable
private fun MacroTile(label: String, value: Double, target: Int, unit: String, color: Color, warnOver: Boolean = true) {
    val over = warnOver && target > 0 && value > target
    val pulse = rememberOverPulse(over)
    val accent = if (over) OverRed else color
    val pct = if (target > 0) (value / target * 100).roundToInt() else 0
    Box(
        Modifier.width(150.dp).height(140.dp).clip(RoundedCornerShape(24.dp))
            .background(Brush.linearGradient(listOf(accent.copy(alpha = if (over) 0.25f + 0.18f * pulse else 0.30f), accent.copy(alpha = 0.09f), InkCard)))
            .background(Brush.linearGradient(listOf(Color.White.copy(alpha = 0.11f), Color.Transparent, accent.copy(alpha = 0.08f))))
            .border(
                1.dp,
                Brush.verticalGradient(
                    if (over) listOf(OverRed.copy(alpha = 0.45f + 0.55f * pulse), OverRed.copy(alpha = 0.25f + 0.35f * pulse))
                    else listOf(Color.White.copy(alpha = 0.20f), Color.White.copy(alpha = 0.04f))
                ),
                RoundedCornerShape(24.dp)
            )
    ) {
        Column(
            Modifier.fillMaxSize().padding(14.dp),
            verticalArrangement = Arrangement.SpaceBetween
        ) {
            Row(Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.SpaceBetween, verticalAlignment = Alignment.CenterVertically) {
                Text(label, fontSize = 12.5.sp, fontWeight = FontWeight.SemiBold, letterSpacing = 0.1.sp,
                    color = if (over) OverRed.copy(alpha = 0.78f + 0.22f * pulse) else Cream.copy(alpha = 0.90f))
                Box(
                    Modifier.clip(CircleShape)
                        .background(if (over) OverRed.copy(alpha = 0.20f) else Color.White.copy(alpha = 0.08f))
                        .padding(horizontal = 8.dp, vertical = 3.dp)
                ) {
                    Text(if (over) "OVER $pct%" else "$pct%", fontSize = 9.5.sp, fontWeight = FontWeight.ExtraBold,
                        color = if (over) OverRed.copy(alpha = 0.75f + 0.25f * pulse) else Cream.copy(alpha = 0.68f))
                }
            }
            Column(verticalArrangement = Arrangement.spacedBy(5.dp)) {
                Row(verticalAlignment = Alignment.Bottom, horizontalArrangement = Arrangement.spacedBy(4.dp)) {
                    Text(fmt(value), fontSize = 25.sp, fontWeight = FontWeight.ExtraBold,
                        color = if (over) OverRed.copy(alpha = 0.80f + 0.20f * pulse) else Cream,
                        letterSpacing = (-0.6).sp)
                    Text("/ ${fmtI(target)}$unit", fontSize = 11.sp, color = Cream.copy(alpha = 0.62f), modifier = Modifier.padding(bottom = 4.dp))
                }
                KcalProgressBar(if (target > 0) (value / target).toFloat() else 0f, accent, height = 6)
                Text(
                    if (target <= 0) "No goal set" else if (over) "over by ${fmt(value - target)}$unit" else "${fmt(target - value)}$unit left",
                    fontSize = 9.5.sp, fontWeight = FontWeight.SemiBold,
                    color = if (over) OverRed.copy(alpha = 0.78f + 0.22f * pulse) else Cream.copy(alpha = 0.50f),
                    maxLines = 1, overflow = TextOverflow.Ellipsis
                )
            }
        }
    }
}

@Composable
private fun TodayScreen(store: Store, refresh: () -> Unit, version: Int, onLogFood: () -> Unit, onOpenFood: (Food) -> Unit, onOpenProfile: () -> Unit) {
    val ctx = LocalContext.current
    val today = todayKey()
    val logs = remember(version, today) { store.logsOn(today) }
    val t = totalsOf(logs)
    val eaten = t.kcal.roundToInt()
    val remaining = max(0, store.goal - eaten)
    val frac = if (store.goal > 0) (eaten.toFloat() / store.goal).coerceIn(0f, 1f) else 0f
    val hour = Calendar.getInstance().get(Calendar.HOUR_OF_DAY)
    val greeting = when { hour < 5 -> "രാത്രി വന്ദനം"; hour < 12 -> "സുപ്രഭാതം"; hour < 17 -> "ഉച്ചവന്ദനം"; else -> "ശുഭ സന്ധ്യ" }
    val dateText = SimpleDateFormat("EEEE, d MMMM", Locale("en", "IN")).format(java.util.Date())
    val streak = streakDays(store)
    val (proteinGoal, carbGoal, fatGoal) = remember(version, store.goal, store.proteinGoal, store.carbGoal, store.fatGoal) { macroTargets(store) }
    val allFoods = store.allFoods()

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

    val scrollState = rememberScrollState()
    val recentFoods = remember(version, today) { store.recentFoods(8) }
    Column(
        Modifier.fillMaxSize().verticalScroll(scrollState)
            .padding(start = 18.dp, end = 18.dp, top = 12.dp, bottom = 136.dp),
        verticalArrangement = Arrangement.spacedBy(14.dp)
    ) {
        // ── Header (subtle scroll parallax — read in the draw phase only) ──
        Row(Modifier.fillMaxWidth().graphicsLayer {
            val v = scrollState.value.coerceAtMost(180)
            translationY = v * 0.22f
            alpha = (1f - v / 420f).coerceIn(0.35f, 1f)
        }, horizontalArrangement = Arrangement.SpaceBetween, verticalAlignment = Alignment.CenterVertically) {
            Column(Modifier.weight(1f)) {
                Text(dateText.uppercase(), color = Turmeric, fontSize = 11.sp, fontWeight = FontWeight.ExtraBold, letterSpacing = 1.3.sp)
                Spacer(Modifier.height(4.dp))
                Text(greeting + if (store.name.isNotBlank()) ", " + store.name.trim().split(" ").first() else "",
                    style = MaterialTheme.typography.headlineMedium, color = Cream)
            }
            Box(
                Modifier.size(46.dp).clip(CircleShape).pressable(onClick = onOpenProfile)
                    .background(Brush.linearGradient(listOf(Turmeric.copy(alpha = 0.22f), InkCard)))
                    .background(Brush.verticalGradient(listOf(Color.White.copy(alpha = 0.14f), Color.Transparent)))
                    .border(1.dp, Hairline, CircleShape),
                contentAlignment = Alignment.Center
            ) {
                Text(store.name.firstOrNull()?.uppercase() ?: "K", fontWeight = FontWeight.ExtraBold, color = Cream, fontSize = 18.sp)
            }
        }

        // ── Hero energy card ────────────────────────────────────
        val heroShape = RoundedCornerShape(28.dp)
        Box(
            Modifier.fillMaxWidth().staggerIn(0).shadow(26.dp, heroShape, clip = false)
                .glass(heroShape, tint = InkCard, tintAlpha = 0.82f, sheen = 0.11f, topBorder = 0.25f, bottomBorder = 0.05f)
        ) {
            Box(
                Modifier.align(Alignment.TopEnd).size(200.dp).offset(x = 70.dp, y = (-84).dp).clip(CircleShape)
                    .background(Brush.radialGradient(listOf(Turmeric.copy(alpha = 0.27f), Color.Transparent)))
            )
            Box(
                Modifier.align(Alignment.BottomStart).size(170.dp).offset(x = (-70).dp, y = 84.dp).clip(CircleShape)
                    .background(Brush.radialGradient(listOf(Water.copy(alpha = 0.16f), Color.Transparent)))
            )
            Column(Modifier.padding(20.dp), verticalArrangement = Arrangement.spacedBy(14.dp)) {
                Row(Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.SpaceBetween, verticalAlignment = Alignment.CenterVertically) {
                    Text("TODAY'S ENERGY", fontSize = 10.5.sp, fontWeight = FontWeight.ExtraBold, color = Cream.copy(alpha = 0.72f), letterSpacing = 1.4.sp)
                    Row(
                        Modifier.clip(CircleShape).background(FieldFill).padding(horizontal = 10.dp, vertical = 5.dp),
                        verticalAlignment = Alignment.CenterVertically,
                        horizontalArrangement = Arrangement.spacedBy(5.dp)
                    ) {
                        Text("🔥", fontSize = 11.sp)
                        Text(if (streak > 0) "$streak-day streak" else "Fresh start", color = Turmeric, fontSize = 11.sp, fontWeight = FontWeight.Bold)
                    }
                }
                Row(verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(18.dp)) {
                    KcalRing(frac, 124, 10f, if (eaten > store.goal) Clay else Turmeric) {
                        Column(horizontalAlignment = Alignment.CenterHorizontally) {
                            AnimatedNumber(if (eaten > store.goal) eaten - store.goal else remaining, 30, if (eaten > store.goal) Clay else Cream)
                            Text(
                                if (eaten > store.goal) "kcal over" else "kcal left",
                                fontSize = 10.5.sp, color = Cream.copy(alpha = 0.68f), fontWeight = FontWeight.SemiBold
                            )
                        }
                    }
                    Column(Modifier.weight(1f), verticalArrangement = Arrangement.spacedBy(12.dp)) {
                        Row(horizontalArrangement = Arrangement.spacedBy(18.dp)) {
                            HeroStat("EATEN", fmtI(eaten))
                            HeroStat("GOAL", fmtI(store.goal))
                        }
                        PrimaryPill("Log food", Icons.Filled.Add, onClick = onLogFood, modifier = Modifier.fillMaxWidth(), bg = Cream, fg = Ink)
                        if (eaten > store.goal) {
                            Text("${fmtI(eaten - store.goal)} kcal over goal — one walk, no guilt.", fontSize = 11.sp, color = Clay, fontWeight = FontWeight.SemiBold)
                        }
                    }
                }
            }
        }

        // ── Quick actions ───────────────────────────────────────
        Row(
            Modifier.fillMaxWidth().horizontalScroll(rememberScrollState()),
            horizontalArrangement = Arrangement.spacedBy(8.dp)
        ) {
            val last = store.logs.lastOrNull()
            if (last != null) {
                SmallActionPill("↻  Repeat ${last.name.take(14)}", onClick = {
                    store.logs.add(last.copy(date = today)); store.save(); refresh()
                    toast(ctx, "Repeated ${last.name}")
                }, accent = Cream)
            }
            if (logs.isEmpty()) {
                val yest = store.logsOn(dateKey(-1))
                if (yest.isNotEmpty()) SmallActionPill("Copy yesterday (${yest.size})", onClick = {
                    store.logs.addAll(yest.map { it.copy(date = today) }); store.save(); refresh()
                    toast(ctx, "Copied ${yest.size} item(s) from yesterday")
                }, accent = Turmeric)
            }
            SmallActionPill("+ 250 ml water", onClick = {
                store.water[today] = minOf(20, (store.water[today] ?: 0) + 1); store.save(); refresh()
            }, accent = Water)
        }

        // ── Log again · one-tap recent foods ─────────────────────
        if (recentFoods.isNotEmpty()) {
            Column(verticalArrangement = Arrangement.spacedBy(9.dp)) {
                SectionHeader("Log again", actionLabel = "All foods →", onAction = onLogFood)
                LazyRow(horizontalArrangement = Arrangement.spacedBy(8.dp), modifier = Modifier.fillMaxWidth()) {
                    items(recentFoods, key = { it.id }) { rf ->
                        RecentPill(rf) {
                            val mealNow = when { hour < 11 -> "Breakfast"; hour < 16 -> "Lunch"; hour < 20 -> "Evening"; else -> "Dinner" }
                            store.logs.add(
                                LogEntry(
                                    date = today, foodId = rf.id, name = rf.name, serving = rf.serving,
                                    qty = 1.0, meal = mealNow, kcal = rf.kcal, p = rf.p, c = rf.c,
                                    f = rf.f, fibre = rf.fibre, sugar = rf.sugar, sodium = rf.sodium
                                )
                            )
                            store.save(); refresh()
                            toast(ctx, "Added ${rf.name} · ${fmtI(rf.kcal)} kcal")
                        }
                    }
                }
            }
        }

        // ── Macro tiles carousel ────────────────────────────────
        Column(verticalArrangement = Arrangement.spacedBy(10.dp)) {
            SectionHeader("Your day at a glance")
            LazyRow(
                horizontalArrangement = Arrangement.spacedBy(10.dp),
                modifier = Modifier.fillMaxWidth()
            ) {
                item { MacroTile("Protein", t.p, proteinGoal, "g", Leaf) }
                item { MacroTile("Carbs", t.c, carbGoal, "g", Turmeric) }
                item { MacroTile("Fat", t.f, fatGoal, "g", Clay) }
                item { MacroTile("Fibre", t.fibre, 28, "g", Color(0xFF63B7C9)) }
                item { MacroTile("Sugar", t.sugar, 50, "g", Color(0xFFE0708A)) }
            }
        }

        // ── Water ───────────────────────────────────────────────
        val glasses = store.water[today] ?: 0
        SectionCard(index = 2) {
            Row(Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.SpaceBetween, verticalAlignment = Alignment.CenterVertically) {
                Column(Modifier.weight(1f), verticalArrangement = Arrangement.spacedBy(2.dp)) {
                    Text("Water", style = MaterialTheme.typography.titleMedium, color = Cream)
                    Row(verticalAlignment = Alignment.Bottom, horizontalArrangement = Arrangement.spacedBy(6.dp)) {
                        Text("$glasses", fontWeight = FontWeight.ExtraBold, fontSize = 26.sp, color = Water, letterSpacing = (-0.6).sp)
                        Text("/ ${store.waterGoal} glasses · ${"%.2f".format(glasses * store.glassMl / 1000.0)} L",
                            style = MaterialTheme.typography.bodySmall, color = Muted,
                            modifier = Modifier.weight(1f, fill = false).padding(bottom = 4.dp),
                            maxLines = 1, overflow = TextOverflow.Ellipsis)
                    }
                }
                Row(verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                    StepperButton("−") {
                        store.water[today] = max(0, glasses - 1); store.save(); refresh()
                    }
                    StepperButton("+", accent = Water, emphasized = true) {
                        store.water[today] = minOf(20, glasses + 1); store.save(); refresh()
                        if (store.water[today] == store.waterGoal) toast(ctx, "Water goal reached")
                    }
                }
            }
            KcalProgressBar(if (store.waterGoal > 0) glasses.toFloat() / store.waterGoal else 0f, Water)
            val segs = store.waterGoal.coerceIn(3, 14)
            Row(
                Modifier.fillMaxWidth().height(14.dp),
                horizontalArrangement = Arrangement.spacedBy(4.dp),
                verticalAlignment = Alignment.CenterVertically
            ) {
                for (i in 0 until segs) {
                    val filled = i < glasses
                    Box(
                        Modifier.weight(1f).height(14.dp).clip(RoundedCornerShape(5.dp))
                            .background(
                                if (filled) Brush.verticalGradient(listOf(Water, Water.copy(alpha = 0.68f)))
                                else Brush.verticalGradient(listOf(FieldFill, FieldFill))
                            )
                            .border(1.dp, if (filled) Color.Transparent else Hairline, RoundedCornerShape(5.dp))
                    )
                }
            }
            Row(Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.SpaceBetween) {
                Text("${fmtI(glasses * store.glassMl)} ml", style = MaterialTheme.typography.bodySmall, color = Muted)
                Text("${fmtI(store.waterGoal * store.glassMl)} ml goal", style = MaterialTheme.typography.bodySmall, color = Dim)
            }
        }

        // ── Motivation card ─────────────────────────────────────
        Box(
            Modifier.fillMaxWidth().staggerIn(3).clip(RoundedCornerShape(24.dp))
                .background(Brush.linearGradient(listOf(Turmeric.copy(alpha = 0.16f), InkCard, Ink)))
                .border(1.dp, Brush.verticalGradient(listOf(Hairline, Color.Transparent)), RoundedCornerShape(24.dp))
                .padding(18.dp)
        ) {
            Column(verticalArrangement = Arrangement.spacedBy(8.dp)) {
                Text("✦  FOR TOMORROW", color = Turmeric, fontSize = 10.5.sp, fontWeight = FontWeight.ExtraBold, letterSpacing = 1.3.sp)
                Text(motivTitle, style = MaterialTheme.typography.titleLarge, color = Cream)
                Text(motivText, color = Cream.copy(alpha = 0.80f), style = MaterialTheme.typography.bodyMedium, lineHeight = 20.sp)
                Box(
                    Modifier.fillMaxWidth().clip(RoundedCornerShape(14.dp)).background(FieldFill)
                        .padding(horizontal = 12.dp, vertical = 10.dp)
                ) {
                    Text("→  $motivTip", style = MaterialTheme.typography.bodySmall, fontWeight = FontWeight.SemiBold, color = Cream.copy(alpha = 0.92f))
                }
            }
        }

        // ── Week streak card ────────────────────────────────────
        Box(
            Modifier.fillMaxWidth().staggerIn(4).clip(RoundedCornerShape(24.dp))
                .background(Brush.linearGradient(listOf(Turmeric.copy(alpha = 0.10f), InkCard, Ink)))
                .border(1.dp, Brush.verticalGradient(listOf(Hairline, Color.Transparent)), RoundedCornerShape(24.dp))
                .padding(18.dp)
        ) {
            Column(verticalArrangement = Arrangement.spacedBy(14.dp)) {
                Row(Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.SpaceBetween, verticalAlignment = Alignment.CenterVertically) {
                    Text("THIS WEEK", fontSize = 10.5.sp, fontWeight = FontWeight.ExtraBold, color = Cream.copy(alpha = 0.65f), letterSpacing = 1.4.sp)
                    Text(if (streak > 0) "$streak-day streak" else "Log today to start", color = Turmeric, fontSize = 12.sp, fontWeight = FontWeight.Bold)
                }
                Row(Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.SpaceBetween) {
                    for (off in 6 downTo 0) {
                        val dayLogs = store.logsOn(dateKey(-off))
                        val tot = totalsOf(dayLogs).kcal.roundToInt()
                        val done = tot > 0 && tot <= store.goal * 1.08
                        val cal = Calendar.getInstance().apply { add(Calendar.DAY_OF_YEAR, -off) }
                        val letter = "SMTWTFS"[cal.get(Calendar.DAY_OF_WEEK) - 1].toString()
                        val isToday = off == 0
                        Column(horizontalAlignment = Alignment.CenterHorizontally, verticalArrangement = Arrangement.spacedBy(6.dp)) {
                            Text(letter, fontSize = 10.sp, color = if (isToday) Turmeric else Muted, fontWeight = FontWeight.Bold)
                            Box(
                                Modifier.size(38.dp).clip(CircleShape)
                                    .background(if (done) Leaf else FieldFill)
                                    .then(if (isToday) Modifier.border(1.5.dp, Turmeric, CircleShape) else Modifier),
                                contentAlignment = Alignment.Center
                            ) {
                                Text(
                                    if (done) "✓" else if (tot >= 1000) "%.1fk".format(tot / 1000f) else "$tot",
                                    fontSize = 11.sp, fontWeight = FontWeight.Bold,
                                    color = if (done) Color(0xFF06170D) else Muted
                                )
                            }
                        }
                    }
                }
            }
        }

        FastCard(store, refresh, version)
        SleepCard(store, refresh, version)

        // ── Meals ───────────────────────────────────────────────
        SectionHeader("Today's meals")
        if (logs.isEmpty()) {
            SectionCard(index = 7) {
                Row(verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(12.dp)) {
                    FoodTile(Food("empty", "Banana leaf", cat = "Lunch"), 50)
                    Column(Modifier.weight(1f)) {
                        Text("Nothing logged yet", fontWeight = FontWeight.Bold, style = MaterialTheme.typography.titleMedium, color = Cream)
                        Text("Your first meal will appear here, with macros per meal.", color = Muted, style = MaterialTheme.typography.bodySmall)
                    }
                }
                PrimaryPill("Add your first food", Icons.Filled.Add, onClick = onLogFood, modifier = Modifier.fillMaxWidth(), bg = Cream, fg = Ink)
            }
        }
        MEALS.forEach { meal ->
            val items = logs.filter { it.meal == meal }
            if (items.isNotEmpty()) {
                val mt = totalsOf(items)
                Column(verticalArrangement = Arrangement.spacedBy(8.dp)) {
                    Row(Modifier.fillMaxWidth().padding(top = 4.dp), horizontalArrangement = Arrangement.SpaceBetween, verticalAlignment = Alignment.Bottom) {
                        Column {
                            Text(meal.uppercase(), fontSize = 11.sp, fontWeight = FontWeight.ExtraBold, color = Cream, letterSpacing = 1.2.sp)
                            Text("P ${fmt(mt.p)}g · C ${fmt(mt.c)}g · F ${fmt(mt.f)}g · Fibre ${fmt(mt.fibre)}g · Sugar ${fmt(mt.sugar)}g",
                                fontSize = 11.sp, color = Dim, maxLines = 1, overflow = TextOverflow.Ellipsis)
                        }
                        Text("${fmt(mt.kcal)} kcal", color = Turmeric, fontSize = 12.5.sp, fontWeight = FontWeight.Bold)
                    }
                    items.forEachIndexed { i, entry ->
                        val food = allFoods.find { it.id == entry.foodId } ?: Food(entry.foodId, entry.name, serving = entry.serving)
                        val (c1, c2) = tileColors(food)
                        Row(
                            Modifier.fillMaxWidth().staggerIn(i, entry).clip(RoundedCornerShape(18.dp))
                                .background(Brush.horizontalGradient(listOf(c1.copy(alpha = 0.16f), InkRaised)))
                                .border(1.dp, Color.White.copy(alpha = 0.06f), RoundedCornerShape(18.dp))
                                .pressable { onOpenFood(food) }
                                .padding(10.dp),
                            verticalAlignment = Alignment.CenterVertically,
                            horizontalArrangement = Arrangement.spacedBy(11.dp)
                        ) {
                            FoodTile(food, 46, 14)
                            Column(Modifier.weight(1f)) {
                                Text(entry.name, fontWeight = FontWeight.SemiBold, color = Cream, maxLines = 1, overflow = TextOverflow.Ellipsis)
                                Text("${entry.qty} × ${entry.serving} · P ${fmt(entry.p * entry.qty)}g · C ${fmt(entry.c * entry.qty)}g · F ${fmt(entry.f * entry.qty)}g",
                                    fontSize = 11.sp, color = Muted, maxLines = 1, overflow = TextOverflow.Ellipsis)
                            }
                            Text(fmt(entry.kcal * entry.qty), fontWeight = FontWeight.ExtraBold, color = Cream, fontSize = 14.sp)
                            Box(
                                Modifier.size(34.dp).clip(CircleShape).pressable {
                                    store.logs.remove(entry); store.save(); refresh()
                                }.background(Color.White.copy(alpha = 0.05f)),
                                contentAlignment = Alignment.Center
                            ) {
                                Icon(Icons.Filled.Close, contentDescription = "Remove", tint = Muted, modifier = Modifier.size(15.dp))
                            }
                        }
                    }
                }
            }
        }
    }
}

@Composable
private fun FastCard(store: Store, refresh: () -> Unit, version: Int) {
    val ctx = LocalContext.current
    // Local Compose state is the UI source of truth for this card. The Store
    // is a plain class, so reading store.fastStartMs/store.fastGoalH directly
    // does NOT repaint on change — that is why hour chips and the timer used
    // to look dead before a fast started. These states update instantly on
    // tap, persist to the Store, and re-initialise from it when the screen
    // is recreated (e.g. after switching tabs).
    var goalH by remember { mutableIntStateOf(store.fastGoalH) }
    var startMs by remember { mutableLongStateOf(store.fastStartMs) }
    var nowMs by remember { mutableLongStateOf(System.currentTimeMillis()) }
    val active = startMs > 0L
    LaunchedEffect(active) {
        if (active) {
            nowMs = System.currentTimeMillis()
            while (true) {
                delay(1000)
                nowMs = System.currentTimeMillis()
            }
        }
    }
    val elapsedSec = if (active) max(0L, (nowMs - startMs) / 1000) else 0L
    val goalSec = goalH.coerceAtLeast(1) * 3600L
    val leftSec = goalSec - elapsedSec
    SectionCard(index = 5) {
        Row(Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.SpaceBetween, verticalAlignment = Alignment.CenterVertically) {
            Column {
                Text("Fasting", style = MaterialTheme.typography.titleMedium, color = Cream)
                Text(if (active) "Goal ${goalH}h · keep going" else "Not fasting right now · pick your window", style = MaterialTheme.typography.bodySmall, color = Muted)
            }
            if (active) {
                Text("%d:%02d:%02d".format(elapsedSec / 3600, (elapsedSec % 3600) / 60, elapsedSec % 60), color = Turmeric, fontWeight = FontWeight.ExtraBold, fontSize = 22.sp, letterSpacing = (-0.3).sp)
            } else {
                Box(Modifier.size(38.dp).clip(CircleShape).background(Leaf.copy(alpha = 0.14f)), contentAlignment = Alignment.Center) {
                    Text("◔", color = Leaf, fontSize = 18.sp, fontWeight = FontWeight.Bold)
                }
            }
        }
        if (active) {
            KcalProgressBar((elapsedSec.toFloat() / goalSec).coerceIn(0f, 1f), Leaf)
            Text(
                if (leftSec > 0) {
                    val endText = SimpleDateFormat("h:mm a", Locale("en", "IN")).format(java.util.Date(startMs + goalSec * 1000))
                    "${leftSec / 3600}h ${(leftSec % 3600) / 60}m left of ${goalH}h · ends $endText. Water and black tea don't break it."
                } else "Goal reached — ${goalH}h done. End the fast whenever you're ready.",
                style = MaterialTheme.typography.bodySmall, color = Muted
            )
        }
        Row(Modifier.fillMaxWidth().horizontalScroll(rememberScrollState()), horizontalArrangement = Arrangement.spacedBy(8.dp)) {
            listOf(12, 14, 16, 18, 20, 24).forEach { h ->
                PillChip("${h}h", selected = goalH == h, onClick = {
                    goalH = h
                    store.fastGoalH = h; store.save(); refresh()
                    if (active) nowMs = System.currentTimeMillis()
                }, accent = Leaf)
            }
        }
        if (active) {
            GhostPill("End fast & log", onClick = {
                val hours = ((System.currentTimeMillis() - startMs) / 3600000.0 * 100).roundToInt() / 100.0
                store.fastLog.add(0, Triple(hours, goalH, System.currentTimeMillis()))
                while (store.fastLog.size > 30) store.fastLog.removeLast()
                startMs = 0L
                store.fastStartMs = 0L; store.save(); refresh()
                toast(ctx, "Fast logged: $hours hours")
            }, modifier = Modifier.fillMaxWidth())
        } else {
            val last = store.fastLog.firstOrNull()
            Text(last?.let { "Last fast: ${it.first}h of ${it.second}h goal. Stack another one." }
                ?: "Try 16:8 — eat within an 8-hour window. Water and black tea don't break it.",
                style = MaterialTheme.typography.bodySmall, color = Muted)
            PrimaryPill("Start ${goalH}h fast", onClick = {
                val now = System.currentTimeMillis()
                startMs = now; nowMs = now
                store.fastGoalH = goalH; store.fastStartMs = now; store.save(); refresh()
                toast(ctx, "Fast started — ${goalH}h goal")
            }, modifier = Modifier.fillMaxWidth(), bg = Cream, fg = Ink)
        }
    }
}

@Composable
private fun SleepCard(store: Store, refresh: () -> Unit, version: Int) {
    val ctx = LocalContext.current
    val saved = remember(version) { store.sleep[todayKey()] }
    var bed by remember(todayKey()) { mutableStateOf(saved?.bed?.takeIf { it.matches(Regex("\\d{2}:\\d{2}")) } ?: "22:30") }
    var wake by remember(todayKey()) { mutableStateOf(saved?.wake?.takeIf { it.matches(Regex("\\d{2}:\\d{2}")) } ?: "06:30") }
    var quality by remember(todayKey()) { mutableIntStateOf(saved?.quality ?: 3) }
    var picker by remember { mutableStateOf<String?>(null) }
    val valid = bed.matches(Regex("\\d{2}:\\d{2}")) && wake.matches(Regex("\\d{2}:\\d{2}"))
    val mins = if (valid) sleepMinutes(bed, wake) else 0
    SectionCard(index = 6) {
        Row(Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.SpaceBetween, verticalAlignment = Alignment.CenterVertically) {
            Column {
                Text("Sleep", style = MaterialTheme.typography.titleMedium, color = Cream)
                Text(if (saved != null) "Last night · saved" else "Last night", style = MaterialTheme.typography.bodySmall, color = Muted)
            }
            Text(if (valid) "${mins / 60}h %02dm".format(mins % 60) else "—", color = Water, fontWeight = FontWeight.ExtraBold, fontSize = 22.sp)
        }
        Row(Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.spacedBy(10.dp)) {
            TimeField("Bedtime", bed, Water, Modifier.weight(1f)) { picker = "bed" }
            TimeField("Woke up", wake, Water, Modifier.weight(1f)) { picker = "wake" }
        }
        Row(Modifier.fillMaxWidth().horizontalScroll(rememberScrollState()), horizontalArrangement = Arrangement.spacedBy(8.dp)) {
            listOf(1 to "Rough", 2 to "Light", 3 to "Okay", 4 to "Good", 5 to "Deep").forEach { (q, label) ->
                PillChip(label, selected = quality == q, onClick = { quality = q }, accent = Water)
            }
        }
        Text(
            when {
                !valid -> "Set bedtime and wake-up time to see your sleep duration."
                mins >= store.sleepGoalH * 60 -> "That's at/above your ${store.sleepGoalH}h goal. Nicely rested."
                else -> "${(store.sleepGoalH * 60 - mins) / 60}h short of your ${store.sleepGoalH}h goal — no guilt, just notice it."
            },
            style = MaterialTheme.typography.bodySmall, color = Muted
        )
        PrimaryPill("Save last night", onClick = {
            if (!valid) { toast(ctx, "Set bedtime and wake-up time first"); return@PrimaryPill }
            store.sleep[todayKey()] = SleepRec(bed, wake, quality); store.save(); refresh()
            toast(ctx, "Sleep saved — ${mins / 60}h ${mins % 60}m")
        }, modifier = Modifier.fillMaxWidth(), bg = Water, fg = Color(0xFF04171D))
    }
    picker?.let { which ->
        KcalTimePickerDialog(
            title = if (which == "bed") "Bedtime" else "Woke up",
            initial = if (which == "bed") bed else wake,
            accent = Water,
            onDismiss = { picker = null },
            onSave = { hm ->
                if (which == "bed") bed = hm else wake = hm
                picker = null
            }
        )
    }
}
