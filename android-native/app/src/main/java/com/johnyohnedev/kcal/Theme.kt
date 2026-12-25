package com.johnyohnedev.kcal

import android.content.Context
import android.widget.Toast
import androidx.compose.animation.AnimatedContent
import androidx.compose.animation.animateColorAsState
import androidx.compose.animation.core.FastOutSlowInEasing
import androidx.compose.animation.core.RepeatMode
import androidx.compose.animation.core.animateFloat
import androidx.compose.animation.core.animateFloatAsState
import androidx.compose.animation.core.infiniteRepeatable
import androidx.compose.animation.core.rememberInfiniteTransition
import androidx.compose.animation.core.spring
import androidx.compose.animation.core.tween
import androidx.compose.animation.fadeIn
import androidx.compose.animation.fadeOut
import androidx.compose.animation.slideInVertically
import androidx.compose.animation.slideOutVertically
import androidx.compose.animation.togetherWith
import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.Canvas
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.hoverable
import androidx.compose.foundation.interaction.MutableInteractionSource
import androidx.compose.foundation.interaction.collectIsFocusedAsState
import androidx.compose.foundation.interaction.collectIsHoveredAsState
import androidx.compose.foundation.interaction.collectIsPressedAsState
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.ColumnScope
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.RowScope
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxHeight
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.heightIn
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.text.BasicTextField
import androidx.compose.foundation.text.KeyboardOptions
import androidx.compose.material3.Icon
import androidx.compose.material3.LocalTextStyle
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.material3.Typography
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.draw.drawBehind
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.geometry.Size
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.Shape
import androidx.compose.ui.graphics.SolidColor
import androidx.compose.ui.graphics.StrokeCap
import androidx.compose.ui.graphics.TransformOrigin
import androidx.compose.ui.graphics.drawscope.Stroke
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.graphics.vector.ImageVector
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.font.Font
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.input.KeyboardType
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.IntOffset
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import kotlinx.coroutines.delay
import java.util.Locale
import kotlin.math.roundToInt

val APP_VERSION: String = BuildConfig.VERSION_NAME

/** One complete KCAL colour set. Five ship in the app: four dark moods and one light. */
data class KcalPalette(
    val name: String,
    val ink: Color, val inkRaised: Color, val inkCard: Color, val inkGlass: Color,
    val cream: Color, val muted: Color, val dim: Color,
    val turmeric: Color, val leaf: Color, val leafDeep: Color, val clay: Color, val water: Color,
    val hairline: Color, val fill: Color, val isLight: Boolean = false
)

val ObsidianPalette = KcalPalette(
    "Obsidian", Color(0xFF030304), Color(0xFF0D0E12), Color(0xFF101216), Color(0xFF07080B),
    Color(0xFFF5F3EE), Color(0xFFA8AFB9), Color(0xFF707782),
    Color(0xFFF2B857), Color(0xFF4DBB7C), Color(0xFF1D3D2E), Color(0xFFE89A72), Color(0xFF55B4D0),
    Color.White.copy(alpha = 0.13f), Color.White.copy(alpha = 0.055f)
)
val MidnightPalette = KcalPalette(
    "Midnight", Color(0xFF05070F), Color(0xFF0C1120), Color(0xFF101728), Color(0xFF070B16),
    Color(0xFFEFF3FB), Color(0xFF9EAAC4), Color(0xFF6B7794),
    Color(0xFFF2B857), Color(0xFF5AA9E6), Color(0xFF16243A), Color(0xFFE89A72), Color(0xFF55B4D0),
    Color.White.copy(alpha = 0.13f), Color.White.copy(alpha = 0.055f)
)
val ForestPalette = KcalPalette(
    "Forest", Color(0xFF04120C), Color(0xFF0A1C13), Color(0xFF0E2418), Color(0xFF06150E),
    Color(0xFFF1F6EF), Color(0xFFA3BBA9), Color(0xFF6E8774),
    Color(0xFFE9C46A), Color(0xFF7BD389), Color(0xFF143A24), Color(0xFFE8A87C), Color(0xFF63C7B2),
    Color.White.copy(alpha = 0.13f), Color.White.copy(alpha = 0.055f)
)
val EmberPalette = KcalPalette(
    "Ember", Color(0xFF120A07), Color(0xFF1D110C), Color(0xFF241610), Color(0xFF160C08),
    Color(0xFFF8F0E7), Color(0xFFC4AFA0), Color(0xFF8A7568),
    Color(0xFFF0A868), Color(0xFF8FBF7A), Color(0xFF3A2418), Color(0xFFE88A6A), Color(0xFF6FB6C9),
    Color.White.copy(alpha = 0.13f), Color.White.copy(alpha = 0.055f)
)
val DaylightPalette = KcalPalette(
    "Daylight", Color(0xFFF6F1E7), Color(0xFFFFFFFF), Color(0xFFFFFFFF), Color(0xFFFFFFFF),
    Color(0xFF1C2A22), Color(0xFF5B6B61), Color(0xFF8B978F),
    Color(0xFFA9660F), Color(0xFF2E7D52), Color(0xFFDDEBDD), Color(0xFFB85F3C), Color(0xFF2A7C99),
    Color.Black.copy(alpha = 0.10f), Color.Black.copy(alpha = 0.045f), isLight = true
)

val KcalThemes: List<KcalPalette> = listOf(ObsidianPalette, MidnightPalette, ForestPalette, EmberPalette, DaylightPalette)
fun paletteFor(name: String): KcalPalette = KcalThemes.firstOrNull { it.name.equals(name, true) } ?: ObsidianPalette

/** Active palette — a Compose state, so every colour read below recomposes on theme change. */
var ActivePalette by mutableStateOf(ObsidianPalette)

val Cream: Color get() = ActivePalette.cream
val Turmeric: Color get() = ActivePalette.turmeric
val Leaf: Color get() = ActivePalette.leaf
val LeafDeep: Color get() = ActivePalette.leafDeep
val Clay: Color get() = ActivePalette.clay
val Water: Color get() = ActivePalette.water
val Ink: Color get() = ActivePalette.ink
val InkRaised: Color get() = ActivePalette.inkRaised
val InkCard: Color get() = ActivePalette.inkCard
val InkGlass: Color get() = ActivePalette.inkGlass
val Muted: Color get() = ActivePalette.muted
val Dim: Color get() = ActivePalette.dim
val Hairline: Color get() = ActivePalette.hairline
val FieldFill: Color get() = ActivePalette.fill

/** Translucent glass surface: tinted base, soft top sheen and a lit top edge. */
fun Modifier.glass(
    shape: Shape,
    tint: Color = InkGlass,
    tintAlpha: Float = 0.78f,
    sheen: Float = 0.08f,
    topBorder: Float = 0.20f,
    bottomBorder: Float = 0.05f
): Modifier {
    val light = ActivePalette.isLight
    val edgeTop = if (light) Color.Black.copy(alpha = topBorder * 0.45f) else Color.White.copy(alpha = topBorder)
    val edgeBottom = if (light) Color.Black.copy(alpha = bottomBorder * 0.45f) else Color.White.copy(alpha = bottomBorder)
    return this
        .clip(shape)
        .background(tint.copy(alpha = tintAlpha))
        .background(Brush.verticalGradient(listOf(Color.White.copy(alpha = sheen), Color.White.copy(alpha = 0.015f), Color.Transparent)))
        .border(1.dp, Brush.verticalGradient(listOf(edgeTop, edgeBottom)), shape)
}

val BodyFont = FontFamily(
    Font(R.font.manrope_regular),
    Font(R.font.manrope_medium, FontWeight.Medium),
    Font(R.font.manrope_semibold, FontWeight.SemiBold),
    Font(R.font.manrope_bold, FontWeight.Bold),
    Font(R.font.manrope_extrabold, FontWeight.ExtraBold)
)

// Single geometric family everywhere (like the reference), tightly tracked display sizes
val KcalTypography = Typography(
    headlineLarge = TextStyle(fontFamily = BodyFont, fontSize = 34.sp, fontWeight = FontWeight.ExtraBold, letterSpacing = (-1).sp, color = Cream),
    headlineMedium = TextStyle(fontFamily = BodyFont, fontSize = 28.sp, fontWeight = FontWeight.ExtraBold, letterSpacing = (-0.6).sp, color = Cream),
    titleLarge = TextStyle(fontFamily = BodyFont, fontSize = 20.sp, fontWeight = FontWeight.ExtraBold, letterSpacing = (-0.3).sp, color = Cream),
    titleMedium = TextStyle(fontFamily = BodyFont, fontSize = 16.sp, fontWeight = FontWeight.Bold, color = Cream),
    bodyLarge = TextStyle(fontFamily = BodyFont, fontSize = 15.sp, fontWeight = FontWeight.Medium, color = Cream),
    bodyMedium = TextStyle(fontFamily = BodyFont, fontSize = 14.sp, color = Cream),
    bodySmall = TextStyle(fontFamily = BodyFont, fontSize = 12.sp, fontWeight = FontWeight.Medium, color = Muted),
    labelLarge = TextStyle(fontFamily = BodyFont, fontSize = 14.sp, fontWeight = FontWeight.Bold, color = Cream),
    labelMedium = TextStyle(fontFamily = BodyFont, fontSize = 12.sp, fontWeight = FontWeight.SemiBold, color = Cream),
    labelSmall = TextStyle(fontFamily = BodyFont, fontSize = 11.sp, fontWeight = FontWeight.Bold, color = Muted)
)

val TileGradients = listOf(
    Color(0xFF2F8A5B) to Color(0xFF123A26),
    Color(0xFFC98B2A) to Color(0xFF553510),
    Color(0xFFC66A45) to Color(0xFF55281A),
    Color(0xFF8A7A2E) to Color(0xFF3A3413),
    Color(0xFF2E7E96) to Color(0xFF123640),
    Color(0xFF7A4B5E) to Color(0xFF311D27),
    Color(0xFF4A6258) to Color(0xFF1B2923),
    Color(0xFF9A5730) to Color(0xFF402213)
)

val FoodEmoji = mapOf(
    "Breakfast" to "🍳", "Lunch" to "🍛", "Biriyani" to "🍛", "Arabic" to "🥙", "Snacks" to "🍢", "Drinks" to "🥤", "Dinner" to "🍽️",
    "Indian" to "🍛", "Italian" to "🍝", "Japanese" to "🍣", "Chinese" to "🥟", "Mexican" to "🌮",
    "American" to "🍔", "Middle Eastern" to "🥙", "Thai" to "🍜", "Korean" to "🍲",
    "Mediterranean" to "🥗", "European" to "🥖", "African" to "🍲", "Soups" to "🍜",
    "Seafood" to "🐟", "Healthy" to "🥗", "Fruits" to "🍌", "Desserts" to "🍮",
    "Bakery" to "🥐", "Salads" to "🥗", "Grill" to "🍖", "South East Asian" to "🍜", "Latin American" to "🫔"
)

val CATS = listOf("All", "Favourites", "Breakfast", "Lunch", "Biriyani", "Arabic", "Snacks", "Drinks", "Dinner", "Indian", "Italian", "Japanese", "Chinese", "Mexican", "American", "Middle Eastern", "Thai", "Korean", "Mediterranean", "European", "African", "Soups", "Seafood", "Healthy", "Fruits", "Desserts", "Bakery", "Salads", "Grill", "Mine")
val MEALS = listOf("Breakfast", "Lunch", "Evening", "Dinner")

private var currentToast: Toast? = null
fun toast(ctx: Context, msg: String) {
    currentToast?.cancel()
    currentToast = Toast.makeText(ctx.applicationContext, msg, Toast.LENGTH_SHORT)
    currentToast?.show()
}

/** In-app theme notice: replaced at once on every tap, so old theme names never queue up. */
data class ThemeNoticeState(val name: String, val seq: Long)
var ThemeNotice by mutableStateOf<ThemeNoticeState?>(null)
fun showThemeNotice(name: String) { ThemeNotice = ThemeNoticeState(name, System.nanoTime()) }
fun fmt(n: Double): String = "%,d".format(Locale("en", "IN"), n.roundToInt())
fun fmtI(n: Int): String = fmt(n.toDouble())
fun mb(bytes: Long): String = "%.1f".format(bytes / 1048576.0)

fun tileColors(food: Food): Pair<Color, Color> =
    TileGradients[((food.tone % TileGradients.size) + TileGradients.size) % TileGradients.size]

/** Springy press feedback plus a minimal hover bloom — used on every tappable surface. */
@Composable
fun Modifier.pressable(enabled: Boolean = true, onClick: () -> Unit): Modifier {
    val source = remember { MutableInteractionSource() }
    val pressed by source.collectIsPressedAsState()
    val hovered by source.collectIsHoveredAsState()
    val scale by animateFloatAsState(
        when {
            !enabled -> 1f
            pressed -> 0.965f
            hovered -> 1.018f
            else -> 1f
        },
        spring(dampingRatio = 0.55f, stiffness = 700f), label = "pressScale"
    )
    val bloom by animateFloatAsState(
        if (hovered && enabled) 1f else 0f,
        tween(220, easing = FastOutSlowInEasing), label = "hoverBloom"
    )
    return this
        .graphicsLayer { scaleX = scale; scaleY = scale }
        .drawBehind {
            if (bloom > 0.01f) {
                val r = size.maxDimension * 0.72f
                drawCircle(
                    brush = Brush.radialGradient(
                        listOf(Turmeric.copy(alpha = 0.13f * bloom), Color.Transparent),
                        center = center, radius = r
                    ),
                    radius = r, center = center
                )
            }
        }
        .clickable(interactionSource = source, indication = null, enabled = enabled, onClick = onClick)
        .hoverable(source)
}

/** Quick, capped rise-and-fade entrance — keeps screen switches snappy, never sluggish. */
@Composable
fun Modifier.staggerIn(index: Int = 0, key: Any? = Unit): Modifier {
    var shown by remember(key) { mutableStateOf(false) }
    LaunchedEffect(key) {
        val wait = index.coerceIn(0, 3) * 16L
        if (wait > 0L) delay(wait)
        shown = true
    }
    val a by animateFloatAsState(
        if (shown) 1f else 0f,
        tween(180, easing = FastOutSlowInEasing), label = "staggerA"
    )
    val ty by animateFloatAsState(
        if (shown) 0f else 10f,
        tween(230, easing = FastOutSlowInEasing), label = "staggerY"
    )
    return this.graphicsLayer { alpha = a; translationY = ty.dp.toPx() }
}

/** Theme swatch chip: a tiny ink → accent → leaf gradient plus the theme name. */
@Composable
fun ThemeChip(palette: KcalPalette, selected: Boolean, onClick: () -> Unit) {
    val bg by animateColorAsState(
        if (selected) palette.turmeric.copy(alpha = 0.16f) else FieldFill,
        tween(220, easing = FastOutSlowInEasing), label = "themeChipBg"
    )
    val edge by animateColorAsState(
        if (selected) palette.turmeric.copy(alpha = 0.55f) else Hairline,
        tween(220, easing = FastOutSlowInEasing), label = "themeChipEdge"
    )
    val fg by animateColorAsState(
        if (selected) palette.turmeric else Cream,
        tween(220, easing = FastOutSlowInEasing), label = "themeChipFg"
    )
    Row(
        Modifier.height(38.dp).clip(CircleShape).pressable(onClick = onClick)
            .background(bg)
            .border(1.dp, edge, CircleShape)
            .padding(horizontal = 11.dp),
        verticalAlignment = Alignment.CenterVertically,
        horizontalArrangement = Arrangement.spacedBy(7.dp)
    ) {
        Box(
            Modifier.size(13.dp).clip(CircleShape)
                .background(Brush.linearGradient(listOf(palette.ink, palette.turmeric, palette.leaf)))
                .border(1.dp, Color.White.copy(alpha = 0.25f), CircleShape)
        )
        Text(
            palette.name, color = fg,
            fontSize = 12.5.sp, fontWeight = FontWeight.SemiBold, maxLines = 1
        )
    }
}

@Composable
fun FoodTile(food: Food, size: Int = 50, radius: Int = 15) {
    val (c1, c2) = tileColors(food)
    val emoji = FoodEmoji[food.cat]
    Box(
        Modifier.size(size.dp).clip(RoundedCornerShape(radius.dp))
            .background(Brush.linearGradient(listOf(c1, c2)))
            .border(1.dp, Color.White.copy(alpha = 0.10f), RoundedCornerShape(radius.dp)),
        contentAlignment = Alignment.Center
    ) {
        if (emoji != null) {
            Text(emoji, fontSize = (size * 0.46f).sp)
        } else {
            Text(food.name.take(1).uppercase(), color = Color.White, fontWeight = FontWeight.ExtraBold, fontSize = (size / 2.4).sp)
        }
    }
}

/** Compact one-tap chip: small food tile, name and a plus — for the "log again" strip. */
@Composable
fun RecentPill(food: Food, onClick: () -> Unit) {
    Row(
        Modifier.height(40.dp).pressable(onClick = onClick).glass(CircleShape, tintAlpha = 0.72f, sheen = 0.06f)
            .padding(start = 6.dp, end = 13.dp),
        verticalAlignment = Alignment.CenterVertically,
        horizontalArrangement = Arrangement.spacedBy(8.dp)
    ) {
        FoodTile(food, 28, 9)
        Text(food.name, color = Cream, fontSize = 12.5.sp, fontWeight = FontWeight.SemiBold, maxLines = 1)
        Text("+", color = Turmeric, fontSize = 14.sp, fontWeight = FontWeight.ExtraBold)
    }
}

@Composable
fun FoodPoster(food: Food, onClick: () -> Unit) {
    val (c1, c2) = tileColors(food)
    val emoji = FoodEmoji[food.cat]
    Column(Modifier.width(138.dp).pressable(onClick = onClick)) {
        Box(
            Modifier.fillMaxWidth().height(138.dp).clip(RoundedCornerShape(20.dp))
                .background(Brush.linearGradient(listOf(c1, c2)))
                .border(1.dp, Color.White.copy(alpha = 0.10f), RoundedCornerShape(20.dp))
        ) {
            if (emoji != null) {
                Text(emoji, fontSize = 58.sp, modifier = Modifier.align(Alignment.Center))
            } else {
                Text(food.name.take(1).uppercase(), color = Cream, fontWeight = FontWeight.ExtraBold, fontSize = 46.sp, modifier = Modifier.align(Alignment.Center))
            }
            Box(
                Modifier.align(Alignment.BottomStart).padding(8.dp).clip(CircleShape)
                    .background(Color.Black.copy(alpha = 0.42f)).padding(horizontal = 9.dp, vertical = 4.dp)
            ) {
                Text("${food.kcal} kcal", color = Color.White, fontSize = 11.sp, fontWeight = FontWeight.Bold)
            }
        }
        Spacer(Modifier.height(8.dp))
        Text(food.name, fontWeight = FontWeight.SemiBold, fontSize = 14.sp, color = Cream, maxLines = 1, overflow = TextOverflow.Ellipsis)
        Text(food.serving, fontSize = 11.sp, color = Muted, maxLines = 1, overflow = TextOverflow.Ellipsis)
    }
}

@Composable
fun KcalRing(
    progress: Float,
    size: Int,
    stroke: Float,
    color: Color,
    track: Color = Hairline,
    content: @Composable () -> Unit
) {
    val anim by animateFloatAsState(progress.coerceIn(0f, 1f), spring(dampingRatio = 0.78f, stiffness = 110f), label = "ringArc")
    Box(Modifier.size(size.dp), contentAlignment = Alignment.Center) {
        Canvas(Modifier.fillMaxSize()) {
            val sw = stroke.dp.toPx()
            val inset = sw / 2
            val arcSize = Size(this.size.width - sw, this.size.height - sw)
            drawArc(track, 0f, 360f, false, Offset(inset, inset), arcSize, style = Stroke(sw, cap = StrokeCap.Round))
            if (anim > 0.002f) {
                drawArc(color, -90f, 360f * anim, false, Offset(inset, inset), arcSize, style = Stroke(sw, cap = StrokeCap.Round))
                val angle = Math.toRadians((-90f + 360f * anim).toDouble())
                val r = (this.size.width - sw) / 2f
                val cx = center.x + r * kotlin.math.cos(angle).toFloat()
                val cy = center.y + r * kotlin.math.sin(angle).toFloat()
                drawCircle(Color.White.copy(alpha = 0.92f), radius = sw * 0.26f, center = Offset(cx, cy))
            }
        }
        content()
    }
}

@Composable
fun AnimatedNumber(
    value: Int,
    fontSize: Int = 22,
    color: Color = Cream,
    fontWeight: FontWeight = FontWeight.ExtraBold
) {
    AnimatedContent(
        targetState = value,
        transitionSpec = {
            val sp = spring<IntOffset>(dampingRatio = 0.85f, stiffness = 320f)
            (slideInVertically(sp) { it / 2 } + fadeIn(tween(180))) togetherWith
                (slideOutVertically(sp) { -it / 2 } + fadeOut(tween(140)))
        },
        label = "animatedNumber"
    ) { v ->
        Text(fmtI(v), fontSize = fontSize.sp, fontWeight = fontWeight, color = color, letterSpacing = (-0.5).sp)
    }
}

@Composable
fun KcalProgressBar(
    fraction: Float,
    color: Color,
    modifier: Modifier = Modifier,
    height: Int = 8
) {
    // Scale in the draw phase (graphicsLayer) instead of animating width:
    // no relayout per frame, so the fill stays buttery at 120Hz.
    val anim by animateFloatAsState(
        fraction.coerceIn(0f, 1f),
        spring(dampingRatio = 0.8f, stiffness = 180f, visibilityThreshold = 0.001f), label = "barFill"
    )
    Box(modifier.fillMaxWidth().height(height.dp).clip(CircleShape).background(Hairline)) {
        Box(
            Modifier.fillMaxWidth().fillMaxHeight()
                .graphicsLayer {
                    scaleX = anim.coerceAtLeast(0.0001f)
                    transformOrigin = TransformOrigin(0f, 0.5f)
                }
                .background(Brush.horizontalGradient(listOf(color.copy(alpha = 0.72f), color)))
        )
    }
}

val OverRed = Color(0xFFE5484D)

/** Gentle red pulse used on any macro that goes over its recommended limit. */
@Composable
fun rememberOverPulse(over: Boolean): Float {
    if (!over) return 0f
    val t = rememberInfiniteTransition(label = "overPulse")
    val a by t.animateFloat(
        initialValue = 0.35f,
        targetValue = 1f,
        animationSpec = infiniteRepeatable(tween(550, easing = FastOutSlowInEasing), RepeatMode.Reverse),
        label = "overPulseA"
    )
    return a
}

@Composable
fun MacroBar(label: String, value: Double, target: Int, unit: String, color: Color, warnOver: Boolean = true) {
    val over = warnOver && target > 0 && value > target
    val pulse = rememberOverPulse(over)
    Column(Modifier.fillMaxWidth(), verticalArrangement = Arrangement.spacedBy(6.dp)) {
        Row(Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.SpaceBetween, verticalAlignment = Alignment.Bottom) {
            Text(label, style = MaterialTheme.typography.bodyMedium, fontWeight = FontWeight.SemiBold,
                color = if (over) OverRed.copy(alpha = 0.72f + 0.28f * pulse) else Cream)
            Text(if (over) "OVER · ${fmt(value)}$unit / $target$unit" else "${fmt(value)}$unit / $target$unit",
                style = MaterialTheme.typography.bodySmall,
                fontWeight = if (over) FontWeight.Bold else FontWeight.Normal,
                color = if (over) OverRed else Muted)
        }
        KcalProgressBar(
            if (target > 0) (value / target).toFloat() else 0f,
            if (over) OverRed.copy(alpha = 0.68f + 0.32f * pulse) else color
        )
    }
}

@Composable
fun PillChip(
    text: String,
    selected: Boolean,
    onClick: () -> Unit,
    modifier: Modifier = Modifier,
    accent: Color = Turmeric
) {
    val bg by androidx.compose.animation.animateColorAsState(
        if (selected) accent else FieldFill,
        spring(dampingRatio = 0.8f, stiffness = 350f), label = "chipBg"
    )
    val fg by androidx.compose.animation.animateColorAsState(
        if (selected) (if (ActivePalette.isLight) Color.White else Color(0xFF1A1203)) else Cream,
        label = "chipFg"
    )
    Row(
        modifier.height(36.dp).clip(CircleShape).pressable(onClick = onClick).background(bg)
            .then(if (!selected) Modifier.border(1.dp, Hairline, CircleShape) else Modifier)
            .padding(horizontal = 14.dp),
        verticalAlignment = Alignment.CenterVertically,
        horizontalArrangement = Arrangement.Center
    ) {
        Text(text, color = fg, fontSize = 13.sp, fontWeight = FontWeight.SemiBold, maxLines = 1)
    }
}

@Composable
fun PrimaryPill(
    text: String,
    icon: ImageVector? = null,
    onClick: () -> Unit,
    modifier: Modifier = Modifier,
    bg: Color = Cream,
    fg: Color = Ink,
    height: Int = 46,
    fontSize: Int = 14,
    enabled: Boolean = true
) {
    Row(
        modifier.height(height.dp).clip(CircleShape).pressable(enabled = enabled, onClick = onClick)
            .background(if (enabled) bg else bg.copy(alpha = 0.35f))
            .padding(horizontal = 16.dp),
        verticalAlignment = Alignment.CenterVertically,
        horizontalArrangement = Arrangement.spacedBy(7.dp, Alignment.CenterHorizontally)
    ) {
        if (icon != null) Icon(icon, contentDescription = null, tint = fg, modifier = Modifier.size(17.dp))
        Text(text, color = fg, fontWeight = FontWeight.Bold, fontSize = fontSize.sp, maxLines = 1, overflow = TextOverflow.Ellipsis)
    }
}

@Composable
fun GhostPill(
    text: String,
    icon: ImageVector? = null,
    onClick: () -> Unit,
    modifier: Modifier = Modifier,
    enabled: Boolean = true,
    height: Int = 46,
    fontSize: Int = 14,
    tint: Color = Cream
) {
    Row(
        modifier.height(height.dp).clip(CircleShape).pressable(enabled = enabled, onClick = onClick)
            .background(FieldFill)
            .border(1.dp, Hairline, CircleShape)
            .padding(horizontal = 16.dp),
        verticalAlignment = Alignment.CenterVertically,
        horizontalArrangement = Arrangement.spacedBy(7.dp, Alignment.CenterHorizontally)
    ) {
        if (icon != null) Icon(icon, contentDescription = null, tint = tint.copy(alpha = if (enabled) 1f else 0.5f), modifier = Modifier.size(17.dp))
        Text(text, color = tint.copy(alpha = if (enabled) 1f else 0.5f), fontWeight = FontWeight.Bold, fontSize = fontSize.sp, maxLines = 1, overflow = TextOverflow.Ellipsis)
    }
}

@Composable
fun SmallActionPill(text: String, onClick: () -> Unit, accent: Color = Cream, modifier: Modifier = Modifier) {
    Row(
        modifier.height(34.dp).clip(CircleShape).pressable(onClick = onClick)
            .background(accent.copy(alpha = 0.12f))
            .border(1.dp, accent.copy(alpha = 0.22f), CircleShape)
            .padding(horizontal = 13.dp),
        verticalAlignment = Alignment.CenterVertically,
        horizontalArrangement = Arrangement.spacedBy(6.dp)
    ) {
        Text(text, color = accent, fontSize = 12.sp, fontWeight = FontWeight.Bold, maxLines = 1)
    }
}

@Composable
fun StepperButton(
    symbol: String,
    accent: Color = Cream,
    emphasized: Boolean = false,
    onClick: () -> Unit
) {
    val tint = if (emphasized) accent else Cream
    val fill = if (emphasized) accent.copy(alpha = 0.16f) else FieldFill
    val edge = if (emphasized) accent.copy(alpha = 0.38f) else Hairline
    Box(
        Modifier.size(38.dp).clip(CircleShape).pressable(onClick = onClick)
            .background(fill)
            .border(1.dp, edge, CircleShape),
        contentAlignment = Alignment.Center
    ) {
        Text(symbol, fontSize = 19.sp, fontWeight = FontWeight.Bold, color = tint)
    }
}

/** Setting stepper: label + big value stacked on the left, − / + grouped on the right (never squeezes the number). */
@Composable
fun StepperRow(
    label: String,
    sub: String,
    value: String,
    onMinus: () -> Unit,
    onPlus: () -> Unit,
    accent: Color = Turmeric
) {
    Row(
        Modifier.fillMaxWidth().clip(RoundedCornerShape(18.dp))
            .background(Brush.verticalGradient(listOf(Color.White.copy(alpha = 0.052f), Color.White.copy(alpha = 0.022f))))
            .border(1.dp, Color.White.copy(alpha = 0.07f), RoundedCornerShape(18.dp))
            .padding(start = 14.dp, end = 10.dp, top = 10.dp, bottom = 10.dp),
        horizontalArrangement = Arrangement.spacedBy(10.dp),
        verticalAlignment = Alignment.CenterVertically
    ) {
        Column(Modifier.weight(1f), verticalArrangement = Arrangement.spacedBy(1.dp)) {
            Text(label, fontWeight = FontWeight.SemiBold, fontSize = 14.sp, color = Cream, maxLines = 1, overflow = TextOverflow.Ellipsis)
            Row(verticalAlignment = Alignment.Bottom, horizontalArrangement = Arrangement.spacedBy(7.dp)) {
                Text(value, fontWeight = FontWeight.ExtraBold, fontSize = 24.sp, color = accent, letterSpacing = (-0.5).sp,
                    style = LocalTextStyle.current.copy(fontFeatureSettings = "tnum"), maxLines = 1)
                Text(sub, fontSize = 11.5.sp, fontWeight = FontWeight.Medium, color = Muted, maxLines = 1,
                    overflow = TextOverflow.Ellipsis,
                    modifier = Modifier.weight(1f, fill = false).padding(bottom = 4.dp))
            }
        }
        Row(verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(7.dp)) {
            StepperButton("−", onClick = onMinus)
            StepperButton("+", accent = accent, emphasized = true, onClick = onPlus)
        }
    }
}

@Composable
fun SectionCard(
    modifier: Modifier = Modifier,
    index: Int = 0,
    content: @Composable ColumnScope.() -> Unit
) {
    Box(modifier = modifier.fillMaxWidth().staggerIn(index).glass(RoundedCornerShape(22.dp), tintAlpha = 0.72f)) {
        Column(
            Modifier.padding(horizontal = 16.dp, vertical = 16.dp),
            verticalArrangement = Arrangement.spacedBy(11.dp),
            content = content
        )
    }
}

@Composable
fun SectionHeader(title: String, modifier: Modifier = Modifier, actionLabel: String? = null, onAction: (() -> Unit)? = null) {
    Row(modifier.fillMaxWidth().padding(top = 4.dp), horizontalArrangement = Arrangement.SpaceBetween, verticalAlignment = Alignment.CenterVertically) {
        Text(title, style = MaterialTheme.typography.titleLarge, color = Cream, modifier = Modifier.weight(1f))
        if (actionLabel != null && onAction != null) {
            Text(actionLabel, color = Turmeric, fontSize = 13.sp, fontWeight = FontWeight.Bold,
                modifier = Modifier.clip(CircleShape).pressable(onClick = onAction).padding(horizontal = 6.dp, vertical = 4.dp))
        }
    }
}

/**
 * Animated input field: label sits above the box (no floating notch), the border,
 * fill, label and icon tint glide on focus and the box lifts a little while typing.
 */
@Composable
fun KcalField(
    value: String,
    onValueChange: (String) -> Unit,
    modifier: Modifier = Modifier,
    label: String? = null,
    placeholder: String? = null,
    leading: ImageVector? = null,
    trailing: (@Composable () -> Unit)? = null,
    singleLine: Boolean = true,
    keyboardType: KeyboardType = KeyboardType.Text,
    shape: Shape = RoundedCornerShape(16.dp),
    fontSize: Int = 14
) {
    val source = remember { MutableInteractionSource() }
    val focused by source.collectIsFocusedAsState()
    val borderColor by animateColorAsState(
        if (focused) Turmeric.copy(alpha = 0.85f) else Hairline,
        tween(180, easing = FastOutSlowInEasing), label = "fieldBorder"
    )
    val fillColor by animateColorAsState(
        if (focused) Turmeric.copy(alpha = if (ActivePalette.isLight) 0.10f else 0.07f) else FieldFill,
        tween(180, easing = FastOutSlowInEasing), label = "fieldFill"
    )
    val labelColor by animateColorAsState(
        if (focused) Turmeric else Muted,
        tween(180, easing = FastOutSlowInEasing), label = "fieldLabel"
    )
    val iconTint by animateColorAsState(
        if (focused) Turmeric else Muted,
        tween(180, easing = FastOutSlowInEasing), label = "fieldIcon"
    )
    val scale by animateFloatAsState(
        if (focused) 1.015f else 1f,
        spring(dampingRatio = 0.62f, stiffness = 520f), label = "fieldScale"
    )
    Column(modifier) {
        if (label != null) {
            Text(
                label, color = labelColor, fontSize = 11.5.sp, fontWeight = FontWeight.Bold,
                letterSpacing = 0.2.sp, maxLines = 1, overflow = TextOverflow.Ellipsis,
                modifier = Modifier.padding(start = 4.dp, bottom = 5.dp)
            )
        }
        BasicTextField(
            value = value,
            onValueChange = onValueChange,
            modifier = Modifier.fillMaxWidth()
                .graphicsLayer { scaleX = scale; scaleY = scale }
                .clip(shape)
                .background(fillColor)
                .border(1.dp, borderColor, shape),
            singleLine = singleLine,
            textStyle = TextStyle(fontFamily = BodyFont, fontSize = fontSize.sp, fontWeight = FontWeight.Medium, color = Cream),
            keyboardOptions = KeyboardOptions(keyboardType = keyboardType),
            cursorBrush = SolidColor(Turmeric),
            interactionSource = source,
            decorationBox = { inner ->
                Row(
                    Modifier.heightIn(min = 52.dp).padding(
                        start = if (leading != null) 12.dp else 15.dp,
                        end = 8.dp,
                        top = 8.dp,
                        bottom = 8.dp
                    ),
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.spacedBy(8.dp)
                ) {
                    if (leading != null) {
                        Icon(leading, contentDescription = null, tint = iconTint, modifier = Modifier.size(20.dp))
                    }
                    Box(Modifier.weight(1f), contentAlignment = Alignment.CenterStart) {
                        if (value.isEmpty() && placeholder != null) {
                            Text(placeholder, color = Dim, fontSize = fontSize.sp, fontFamily = BodyFont,
                                maxLines = 1, overflow = TextOverflow.Ellipsis)
                        }
                        inner()
                    }
                    if (trailing != null) trailing()
                }
            }
        )
    }
}

@Composable
fun StatTile(value: String, label: String, modifier: Modifier = Modifier, accent: Color = Cream) {
    Surface(
        shape = RoundedCornerShape(14.dp),
        color = FieldFill,
        border = BorderStroke(1.dp, Hairline),
        modifier = modifier
    ) {
        Column(Modifier.padding(horizontal = 6.dp, vertical = 9.dp), horizontalAlignment = Alignment.CenterHorizontally) {
            Text(value, fontWeight = FontWeight.ExtraBold, fontSize = 14.sp, color = accent, maxLines = 1, overflow = TextOverflow.Ellipsis)
            Text(label.uppercase(), fontSize = 8.sp, fontWeight = FontWeight.Bold, color = Dim, maxLines = 1, overflow = TextOverflow.Ellipsis, letterSpacing = 0.5.sp)
        }
    }
}

@Composable
fun StatTileRow(items: List<Pair<String, String>>, columns: Int = 3, accent: (Int) -> Color = { Cream }) {
    items.chunked(columns).forEachIndexed { rIdx, row ->
        Row(horizontalArrangement = Arrangement.spacedBy(8.dp), modifier = Modifier.fillMaxWidth()) {
            row.forEachIndexed { cIdx, (label, value) ->
                StatTile(value = value, label = label, modifier = Modifier.weight(1f), accent = accent(rIdx * columns + cIdx))
            }
            repeat(columns - row.size) { Spacer(Modifier.weight(1f)) }
        }
    }
}
