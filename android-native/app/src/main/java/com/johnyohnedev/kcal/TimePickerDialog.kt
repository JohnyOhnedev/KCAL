package com.johnyohnedev.kcal

import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.compose.ui.window.Dialog

/** "HH:mm" (24h storage) -> "7:30 AM" friendly label. */
fun hmLabel(hm: String): String {
    val parts = hm.split(":")
    val h = (parts.getOrNull(0)?.toIntOrNull() ?: 0).coerceIn(0, 23)
    val m = (parts.getOrNull(1)?.toIntOrNull() ?: 0).coerceIn(0, 59)
    val h12 = if (h % 12 == 0) 12 else h % 12
    return "%d:%02d %s".format(h12, m, if (h >= 12) "PM" else "AM")
}

@Composable
fun TimeField(
    label: String,
    value: String,
    accent: Color,
    modifier: Modifier = Modifier,
    onClick: () -> Unit
) {
    Column(
        modifier.clip(RoundedCornerShape(16.dp)).pressable(onClick = onClick)
            .background(FieldFill)
            .border(1.dp, Hairline, RoundedCornerShape(16.dp))
            .padding(horizontal = 14.dp, vertical = 11.dp)
    ) {
        Text(label, fontSize = 11.sp, color = Muted, fontWeight = FontWeight.SemiBold)
        Spacer(Modifier.height(3.dp))
        Text(hmLabel(value), color = accent, fontSize = 19.sp, fontWeight = FontWeight.ExtraBold, letterSpacing = (-0.3).sp)
        Text("Tap to change", fontSize = 9.5.sp, color = Dim, fontWeight = FontWeight.Medium)
    }
}

@Composable
private fun TimeChip(
    text: String,
    selected: Boolean,
    accent: Color,
    modifier: Modifier = Modifier,
    onClick: () -> Unit
) {
    val bg by androidx.compose.animation.animateColorAsState(
        if (selected) accent else FieldFill,
        androidx.compose.animation.core.spring(dampingRatio = 0.8f, stiffness = 350f), label = "timeChipBg"
    )
    val fg by androidx.compose.animation.animateColorAsState(
        if (selected) (if (ActivePalette.isLight) Color.White else Color(0xFF06171E)) else Cream,
        label = "timeChipFg"
    )
    Box(
        modifier.height(42.dp).clip(RoundedCornerShape(13.dp)).pressable(onClick = onClick)
            .background(bg)
            .then(if (!selected) Modifier.border(1.dp, Hairline, RoundedCornerShape(13.dp)) else Modifier),
        contentAlignment = Alignment.Center
    ) {
        Text(text, color = fg, fontSize = 15.sp,
            fontWeight = FontWeight.ExtraBold)
    }
}

/**
 * Tactile, keyboard-free time picker: a big live preview with an explicit
 * AM / PM toggle, then tappable hour chips (1–12) and minute chips
 * (00, 05, …, 55). No numeric typing, no 24h confusion, no endless list.
 * Saved as "HH:mm" (24h) to stay compatible with stored sleep records.
 */
@Composable
fun KcalTimePickerDialog(
    title: String,
    initial: String,
    accent: Color,
    onDismiss: () -> Unit,
    onSave: (String) -> Unit
) {
    val parts = initial.split(":")
    val initH = (parts.getOrNull(0)?.toIntOrNull() ?: 22).coerceIn(0, 23)
    val initM = (parts.getOrNull(1)?.toIntOrNull() ?: 0).coerceIn(0, 59)
    var hour12 by remember { mutableIntStateOf(if (initH % 12 == 0) 12 else initH % 12) }
    // Snap to the nearest 5 minutes so a minute chip is always highlighted.
    var minute by remember { mutableIntStateOf(((initM + 2) / 5 * 5) % 60) }
    var isPm by remember { mutableStateOf(initH >= 12) }
    val hour24 = when {
        isPm && hour12 != 12 -> hour12 + 12
        !isPm && hour12 == 12 -> 0
        else -> hour12
    }

    Dialog(onDismissRequest = onDismiss) {
        Box(
            Modifier.fillMaxWidth().clip(RoundedCornerShape(28.dp))
                .background(Brush.verticalGradient(listOf(InkCard, Ink)))
                .border(1.dp, Hairline, RoundedCornerShape(28.dp))
                .padding(20.dp)
        ) {
            Column(verticalArrangement = Arrangement.spacedBy(12.dp)) {
                Text(title, style = MaterialTheme.typography.titleMedium, color = Cream)
                Row(
                    Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.SpaceBetween,
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    Text(hmLabel("%02d:%02d".format(hour24, minute)), color = accent, fontSize = 40.sp,
                        fontWeight = FontWeight.ExtraBold, letterSpacing = (-1.5).sp)
                    Row(horizontalArrangement = Arrangement.spacedBy(6.dp)) {
                        PillChip("AM", selected = !isPm, onClick = { isPm = false }, accent = accent)
                        PillChip("PM", selected = isPm, onClick = { isPm = true }, accent = accent)
                    }
                }
                Text("Hour", fontSize = 11.sp, color = Muted, fontWeight = FontWeight.Bold, letterSpacing = 1.sp)
                (1..12).chunked(4).forEach { rowHours ->
                    Row(Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                        rowHours.forEach { h ->
                            TimeChip("$h", selected = hour12 == h, accent = accent, modifier = Modifier.weight(1f)) { hour12 = h }
                        }
                    }
                }
                Text("Minutes", fontSize = 11.sp, color = Muted, fontWeight = FontWeight.Bold, letterSpacing = 1.sp)
                (0..55 step 5).chunked(4).forEach { rowMins ->
                    Row(Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                        rowMins.forEach { m ->
                            TimeChip("%02d".format(m), selected = minute == m, accent = accent, modifier = Modifier.weight(1f)) { minute = m }
                        }
                    }
                }
                Row(Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.spacedBy(10.dp)) {
                    GhostPill("Cancel", onClick = onDismiss, modifier = Modifier.weight(1f))
                    PrimaryPill(
                        "Set time",
                        onClick = { onSave("%02d:%02d".format(hour24, minute)) },
                        modifier = Modifier.weight(1f),
                        bg = accent,
                        fg = if (ActivePalette.isLight) Color.White else Color(0xFF06171E)
                    )
                }
            }
        }
    }
}
