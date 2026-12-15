package com.johnyohnedev.kcal

import android.content.Context
import android.widget.Toast
import androidx.compose.animation.AnimatedContent
import androidx.compose.animation.core.FastOutSlowInEasing
import androidx.compose.animation.core.animateFloatAsState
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
import androidx.compose.foundation.interaction.MutableInteractionSource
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
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.text.KeyboardOptions
import androidx.compose.material3.Icon
import androidx.compose.material3.LocalTextStyle
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.OutlinedTextFieldDefaults
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.material3.TextFieldColors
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
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.geometry.Size
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.Shape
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

const val APP_VERSION = "1.4.2"

// KCAL palette — obsidian black glass with Kerala turmeric, leaf, clay and backwater teal accents
val Cream = Color(0xFFF5F3EE)
val Turmeric = Color(0xFFF2B857)
val Leaf = Color(0xFF4DBB7C)
val LeafDeep = Color(0xFF1D3D2E)
val Clay = Color(0xFFE89A72)
val Water = Color(0xFF55B4D0)
val Ink = Color(0xFF030304)
val InkRaised = Color(0xFF0D0E12)
val InkCard = Color(0xFF101216)
val InkGlass = Color(0xFF07080B)
val Muted = Color(0xFFA8AFB9)
val Dim = Color(0xFF707782)

/** Translucent black-glass surface: tinted base, soft top sheen and a lit top edge. */
fun Modifier.glass(
    shape: Shape,
    tint: Color = InkGlass,
    tintAlpha: Float = 0.78f,
    sheen: Float = 0.08f,
    topBorder: Float = 0.20f,
    bottomBorder: Float = 0.05f
): Modifier = this
    .clip(shape)
    .background(tint.copy(alpha = tintAlpha))
    .background(Brush.verticalGradient(listOf(Color.White.copy(alpha = sheen), Color.White.copy(alpha = 0.015f), Color.Transparent)))
    .border(1.dp, Brush.verticalGradient(listOf(Color.White.copy(alpha = topBorder), Color.White.copy(alpha = bottomBorder))), shape)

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

fun toast(ctx: Context, msg: String) = Toast.makeText(ctx, msg, Toast.LENGTH_SHORT).show()
fun fmt(n: Double): String = "%,d".format(Locale("en", "IN"), n.roundToInt())
fun fmtI(n: Int): String = fmt(n.toDouble())
fun mb(bytes: Long): String = "%.1f".format(bytes / 1048576.0)

fun tileColors(food: Food): Pair<Color, Color> =
    TileGradients[((food.tone % TileGradients.size) + TileGradients.size) % TileGradients.size]

/** Springy press-scale feedback with no ripple — used on every tappable surface. */
@Composable
fun Modifier.pressable(enabled: Boolean = true, onClick: () -> Unit): Modifier {
    val source = remember { MutableInteractionSource() }
    val pressed by source.collectIsPressedAsState()
    val scale by animateFloatAsState(
        if (pressed && enabled) 0.965f else 1f,
        spring(dampingRatio = 0.55f, stiffness = 700f), label = "pressScale"
    )
    return this.graphicsLayer { scaleX = scale; scaleY = scale }
        .clickable(interactionSource = source, indication = null, enabled = enabled, onClick = onClick)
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
            Text(food.name.take(1).uppercase(), color = Cream, fontWeight = FontWeight.ExtraBold, fontSize = (size / 2.4).sp)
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
                Text("${food.kcal} kcal", color = Cream, fontSize = 11.sp, fontWeight = FontWeight.Bold)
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
    track: Color = Color.White.copy(alpha = 0.14f),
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
    Box(modifier.fillMaxWidth().height(height.dp).clip(CircleShape).background(Color.White.copy(alpha = 0.09f))) {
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

@Composable
fun MacroBar(label: String, value: Double, target: Int, unit: String, color: Color) {
    Column(Modifier.fillMaxWidth(), verticalArrangement = Arrangement.spacedBy(6.dp)) {
        Row(Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.SpaceBetween, verticalAlignment = Alignment.Bottom) {
            Text(label, style = MaterialTheme.typography.bodyMedium, fontWeight = FontWeight.SemiBold, color = Cream)
            Text("${fmt(value)}$unit / $target$unit", style = MaterialTheme.typography.bodySmall, color = Muted)
        }
        KcalProgressBar(if (target > 0) (value / target).toFloat() else 0f, color)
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
        if (selected) accent else Color.White.copy(alpha = 0.06f),
        spring(dampingRatio = 0.8f, stiffness = 350f), label = "chipBg"
    )
    val fg by androidx.compose.animation.animateColorAsState(
        if (selected) Color(0xFF1A1203) else Cream,
        label = "chipFg"
    )
    Row(
        modifier.height(36.dp).clip(CircleShape).pressable(onClick = onClick).background(bg)
            .then(if (!selected) Modifier.border(1.dp, Color.White.copy(alpha = 0.11f), CircleShape) else Modifier)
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
            .background(Color.White.copy(alpha = 0.05f))
            .border(1.dp, Color.White.copy(alpha = 0.15f), CircleShape)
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
    val fill = if (emphasized) accent.copy(alpha = 0.16f) else Color.White.copy(alpha = 0.055f)
    val edge = if (emphasized) accent.copy(alpha = 0.38f) else Color.White.copy(alpha = 0.13f)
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

@Composable
fun kcalFieldColors(): TextFieldColors = OutlinedTextFieldDefaults.colors(
    focusedTextColor = Cream, unfocusedTextColor = Cream, disabledTextColor = Muted,
    focusedContainerColor = Color.White.copy(alpha = 0.05f), unfocusedContainerColor = Color.White.copy(alpha = 0.045f),
    disabledContainerColor = Color.White.copy(alpha = 0.03f), errorContainerColor = Color.White.copy(alpha = 0.05f),
    cursorColor = Turmeric, errorCursorColor = Clay,
    focusedBorderColor = Turmeric.copy(alpha = 0.75f), unfocusedBorderColor = Color.White.copy(alpha = 0.10f),
    disabledBorderColor = Color.White.copy(alpha = 0.06f), errorBorderColor = Clay,
    focusedLeadingIconColor = Turmeric, unfocusedLeadingIconColor = Muted,
    focusedTrailingIconColor = Cream, unfocusedTrailingIconColor = Muted,
    focusedLabelColor = Turmeric, unfocusedLabelColor = Muted, disabledLabelColor = Dim,
    focusedPlaceholderColor = Dim, unfocusedPlaceholderColor = Dim
)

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
    OutlinedTextField(
        value = value,
        onValueChange = onValueChange,
        modifier = modifier,
        singleLine = singleLine,
        textStyle = TextStyle(fontFamily = BodyFont, fontSize = fontSize.sp, fontWeight = FontWeight.Medium, color = Cream),
        label = label?.let { { Text(it, fontSize = 13.sp) } },
        placeholder = placeholder?.let { { Text(it, color = Dim, fontSize = 14.sp) } },
        leadingIcon = leading?.let { { Icon(it, contentDescription = null, tint = Muted, modifier = Modifier.size(20.dp)) } },
        trailingIcon = trailing,
        shape = shape,
        keyboardOptions = KeyboardOptions(keyboardType = keyboardType),
        colors = kcalFieldColors()
    )
}

@Composable
fun StatTile(value: String, label: String, modifier: Modifier = Modifier, accent: Color = Cream) {
    Surface(
        shape = RoundedCornerShape(14.dp),
        color = Color.White.copy(alpha = 0.045f),
        border = BorderStroke(1.dp, Color.White.copy(alpha = 0.05f)),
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
