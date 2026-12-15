package com.johnyohnedev.kcal

import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.horizontalScroll
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.heightIn
import androidx.compose.foundation.layout.imePadding
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.LazyRow
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.lazy.itemsIndexed
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.verticalScroll
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.Add
import androidx.compose.material.icons.filled.Close
import androidx.compose.material.icons.filled.Delete
import androidx.compose.material.icons.filled.Edit
import androidx.compose.material.icons.filled.Search
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableDoubleStateOf
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.hapticfeedback.HapticFeedbackType
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.platform.LocalHapticFeedback
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.input.KeyboardType
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.compose.ui.window.Dialog
import androidx.compose.ui.window.DialogProperties
import kotlin.math.roundToInt

@Composable
fun Eyebrow(text: String, color: Color = Dim) {
    Text(text.uppercase(), color = color, fontSize = 10.5.sp, fontWeight = FontWeight.ExtraBold, letterSpacing = 1.3.sp)
}

@Composable
fun KcalDialog(onDismiss: () -> Unit, content: @Composable androidx.compose.foundation.layout.ColumnScope.() -> Unit) {
    Dialog(onDismissRequest = onDismiss, properties = DialogProperties(usePlatformDefaultWidth = false)) {
        Surface(
            Modifier.fillMaxWidth().padding(horizontal = 14.dp).heightIn(max = 730.dp).imePadding(),
            shape = RoundedCornerShape(28.dp),
            color = Color(0xFF0F1B15),
            border = BorderStroke(1.dp, Color.White.copy(alpha = 0.12f)),
            shadowElevation = 24.dp,
            tonalElevation = 0.dp
        ) {
            Column(Modifier.padding(18.dp), content = content)
        }
    }
}

@Composable
fun FoodsScreen(store: Store, refresh: () -> Unit, onOpenFood: (Food) -> Unit, onCustom: () -> Unit) {
    var query by remember { mutableStateOf("") }
    var cat by remember { mutableStateOf("All") }
    var sortIdx by remember { mutableIntStateOf(0) }
    val sortLabels = listOf("Default", "Kcal ↑", "Kcal ↓", "Protein")
    val haptics = LocalHapticFeedback.current

    val all = store.allFoods()
    val q = query.trim().lowercase()
    var foods = all.filter { f ->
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
                val f = all.find { it.id == l.foodId } ?: all.find { it.name == l.name }
                if (f != null) seen[l.foodId.ifBlank { l.name }] = f
                if (seen.size >= 10) break
            }
            if (seen.size >= 10) break
        }
        seen.values.toList()
    }

    LazyColumn(
        Modifier.fillMaxSize(),
        contentPadding = PaddingValues(start = 18.dp, end = 18.dp, top = 10.dp, bottom = 178.dp),
        verticalArrangement = Arrangement.spacedBy(10.dp)
    ) {
        item {
            Column(verticalArrangement = Arrangement.spacedBy(3.dp)) {
                Text("കേരള ഭക്ഷണം", color = Turmeric, fontSize = 11.sp, fontWeight = FontWeight.ExtraBold, letterSpacing = 1.2.sp)
                Text("Foods", style = MaterialTheme.typography.headlineLarge, color = Cream)
                Text("Kerala classics, pan-Indian favourites and world flavours — every food individual, no combos.",
                    style = MaterialTheme.typography.bodySmall, color = Muted)
            }
        }
        item {
            KcalField(
                value = query,
                onValueChange = { query = it },
                placeholder = "Search puttu, sushi, tacos…",
                leading = Icons.Filled.Search,
                trailing = if (query.isNotEmpty()) {
                    {
                        IconButton(onClick = { query = "" }) {
                            Icon(Icons.Filled.Close, contentDescription = "Clear search", tint = Muted, modifier = Modifier.size(18.dp))
                        }
                    }
                } else null,
                shape = CircleShape,
                modifier = Modifier.fillMaxWidth()
            )
        }
        item {
            LazyRow(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                items(CATS) { c ->
                    PillChip(
                        text = if (c == "Mine") "Mine ✦" else if (c == "Favourites") "★ Favourites" else c,
                        selected = cat == c,
                        onClick = { cat = c }
                    )
                }
            }
        }
        item {
            Row(Modifier.fillMaxWidth().padding(top = 2.dp), horizontalArrangement = Arrangement.SpaceBetween, verticalAlignment = Alignment.CenterVertically) {
                Text("${foods.size} foods", style = MaterialTheme.typography.bodySmall, fontWeight = FontWeight.Bold, color = Muted)
                Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                    SmallActionPill("Sort: ${sortLabels[sortIdx]}", onClick = {
                        sortIdx = (sortIdx + 1) % sortLabels.size
                        haptics.performHapticFeedback(HapticFeedbackType.TextHandleMove)
                    }, accent = Turmeric)
                    SmallActionPill("+ My food", onClick = onCustom, accent = Leaf)
                }
            }
        }
        if (cat == "All" && q.isBlank() && recent.isNotEmpty()) {
            item {
                SectionHeader("Recently eaten")
            }
            item {
                LazyRow(horizontalArrangement = Arrangement.spacedBy(12.dp)) {
                    items(recent, key = { it.id }) { f ->
                        FoodPoster(f) { onOpenFood(f) }
                    }
                }
            }
        }
        if (foods.isEmpty()) {
            item {
                SectionCard {
                    Column(verticalArrangement = Arrangement.spacedBy(4.dp)) {
                        Text("No foods match", style = MaterialTheme.typography.titleMedium, color = Cream)
                        Text("Try “puttu”, “sushi” or “tacos” — or add your own food with full macros.",
                            style = MaterialTheme.typography.bodySmall, color = Muted)
                    }
                    PrimaryPill("+ Add my own food", onClick = onCustom, modifier = Modifier.fillMaxWidth(), bg = Cream, fg = Ink)
                }
            }
        }
        itemsIndexed(foods, key = { _, f -> f.id }) { index, f ->
            FoodRow(store, f, index) { onOpenFood(f) }
        }
    }
}

@Composable
private fun FoodRow(store: Store, food: Food, index: Int, onOpen: () -> Unit) {
    val fav = store.favs.contains(food.id)
    Row(
        Modifier.fillMaxWidth().staggerIn(index, food.id).clip(RoundedCornerShape(18.dp))
            .background(InkRaised)
            .border(1.dp, Color.White.copy(alpha = 0.055f), RoundedCornerShape(18.dp))
            .pressable(onClick = onOpen)
            .padding(10.dp),
        verticalAlignment = Alignment.CenterVertically,
        horizontalArrangement = Arrangement.spacedBy(12.dp)
    ) {
        FoodTile(food)
        Column(Modifier.weight(1f)) {
            Row(verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(5.dp)) {
                Text(food.name, fontWeight = FontWeight.SemiBold, fontSize = 14.5.sp, color = Cream,
                    maxLines = 1, overflow = TextOverflow.Ellipsis, modifier = Modifier.weight(1f, fill = false))
                if (fav) Text("★", color = Turmeric, fontSize = 12.sp)
            }
            Text(if (food.ml.isNotBlank()) "${food.ml} · ${food.serving}" else food.serving,
                fontSize = 11.5.sp, color = Muted, maxLines = 1, overflow = TextOverflow.Ellipsis)
            Text("P ${food.p}g · C ${food.c}g · F ${food.f}g · Fibre ${food.fibre}g · Sugar ${food.sugar}g",
                fontSize = 10.5.sp, color = Dim, maxLines = 1, overflow = TextOverflow.Ellipsis)
        }
        Column(horizontalAlignment = Alignment.End) {
            Text("${food.kcal}", fontWeight = FontWeight.ExtraBold, fontSize = 17.sp, color = Cream)
            Text("kcal", fontSize = 9.5.sp, color = Dim, fontWeight = FontWeight.Bold)
        }
        Box(
            Modifier.size(36.dp).clip(CircleShape).pressable(onClick = onOpen).background(Leaf),
            contentAlignment = Alignment.Center
        ) {
            Icon(Icons.Filled.Add, contentDescription = "Log", tint = Color(0xFF06170D), modifier = Modifier.size(19.dp))
        }
    }
}

@Composable
fun AddFoodDialog(
    store: Store, food: Food, onDismiss: () -> Unit, onAdded: () -> Unit,
    onEdit: () -> Unit, onRefresh: () -> Unit
) {
    val ctx = LocalContext.current
    val haptics = LocalHapticFeedback.current
    var qty by remember(food.id) { mutableDoubleStateOf(1.0) }
    var gramsMode by remember(food.id) { mutableStateOf(false) }
    var gramsText by remember(food.id) { mutableStateOf("") }
    var meal by remember(food.id) {
        mutableStateOf(when (food.cat) {
            "Breakfast" -> "Breakfast"; "Lunch" -> "Lunch"; "Snacks", "Drinks" -> "Evening"; "Dinner" -> "Dinner"; else -> "Lunch"
        })
    }
    val isFav = store.favs.contains(food.id)
    val per100 = if (food.grams > 0) food.grams else 0

    fun pctOf(value: Int, goalG: Double): Int = if (goalG > 0) ((value * qty) / goalG * 100).roundToInt() else 0

    KcalDialog(onDismiss = onDismiss) {
        Row(verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(10.dp)) {
            FoodTile(food, 54, 16)
            Column(Modifier.weight(1f)) {
                Text(food.name, style = MaterialTheme.typography.titleLarge, color = Cream, maxLines = 1, overflow = TextOverflow.Ellipsis)
                Text(listOf(food.ml, food.serving).filter { it.isNotBlank() }.joinToString(" · "),
                    style = MaterialTheme.typography.bodySmall, color = Muted, maxLines = 1, overflow = TextOverflow.Ellipsis)
            }
            Box(
                Modifier.size(38.dp).clip(CircleShape).pressable {
                    if (isFav) store.favs.remove(food.id) else store.favs.add(food.id)
                    store.save(); onRefresh()
                }.background(Color.White.copy(alpha = 0.06f)),
                contentAlignment = Alignment.Center
            ) { Text(if (isFav) "★" else "☆", fontSize = 18.sp, color = if (isFav) Turmeric else Muted) }
            Box(
                Modifier.size(38.dp).clip(CircleShape).pressable(onClick = onDismiss).background(Color.White.copy(alpha = 0.06f)),
                contentAlignment = Alignment.Center
            ) { Icon(Icons.Filled.Close, contentDescription = "Close", tint = Muted, modifier = Modifier.size(18.dp)) }
        }
        Spacer(Modifier.height(14.dp))
        Column(
            Modifier.weight(1f, fill = false).verticalScroll(rememberScrollState()),
            verticalArrangement = Arrangement.spacedBy(12.dp)
        ) {
            if (per100 > 0) {
                val k = 100.0 / per100
                Text("Per 100 g: ${fmt(food.kcal * k)} kcal · P ${fmt(food.p * k)}g · C ${fmt(food.c * k)}g · F ${fmt(food.f * k)}g",
                    color = Turmeric, fontSize = 12.sp, fontWeight = FontWeight.Bold)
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
            StatTileRow(stats, 3) { idx ->
                when (idx) {
                    0 -> Turmeric
                    1 -> Leaf
                    2 -> Turmeric
                    3 -> Clay
                    else -> Cream
                }
            }
            Eyebrow("How much?")
            Row(Modifier.horizontalScroll(rememberScrollState()), horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                listOf(0.5 to "½ serving", 1.0 to "1 serving", 1.5 to "1½ servings", 2.0 to "2 servings").forEach { (q, label) ->
                    PillChip(label, selected = !gramsMode && qty == q, onClick = {
                        qty = q; gramsMode = false; gramsText = ""
                    })
                }
            }
            if (per100 > 0) {
                KcalField(
                    value = gramsText,
                    onValueChange = { v ->
                        gramsText = v
                        val g = v.toDoubleOrNull()
                        if (g != null && g > 0) { gramsMode = true; qty = g / per100 }
                        else if (v.isEmpty()) { gramsMode = false; qty = 1.0 }
                    },
                    label = "Or weigh it (g)",
                    placeholder = "Typical serving ${per100} g",
                    keyboardType = KeyboardType.Decimal,
                    modifier = Modifier.fillMaxWidth()
                )
            }
            Eyebrow("Add to")
            Row(Modifier.horizontalScroll(rememberScrollState()), horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                MEALS.forEach { m ->
                    PillChip(m, selected = meal == m, onClick = { meal = m }, accent = Leaf)
                }
            }
            if (food.custom) {
                Row(horizontalArrangement = Arrangement.spacedBy(10.dp)) {
                    GhostPill("Edit", Icons.Filled.Edit, onClick = onEdit, modifier = Modifier.weight(1f))
                    GhostPill("Delete", Icons.Filled.Delete, onClick = {
                        store.customFoods.removeAll { it.id == food.id }
                        store.favs.remove(food.id); store.save(); onRefresh(); onDismiss()
                        toast(ctx, "Deleted " + food.name)
                    }, modifier = Modifier.weight(1f), tint = Clay)
                }
            }
        }
        Spacer(Modifier.height(14.dp))
        Row(horizontalArrangement = Arrangement.spacedBy(10.dp), verticalAlignment = Alignment.CenterVertically) {
            GhostPill("Cancel", onClick = onDismiss, modifier = Modifier.weight(1f))
            PrimaryPill(
                text = "Add · ${fmt(food.kcal * qty)} kcal",
                icon = Icons.Filled.Add,
                onClick = {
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
                },
                modifier = Modifier.weight(1.35f), bg = Cream, fg = Ink
            )
        }
    }
}

@Composable
fun CustomFoodDialog(store: Store, initial: Food?, onDismiss: () -> Unit, onSaved: () -> Unit) {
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

    KcalDialog(onDismiss = onDismiss) {
        Row(verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(10.dp)) {
            Column(Modifier.weight(1f)) {
                Text(if (initial == null) "My own food" else "Edit my food", style = MaterialTheme.typography.titleLarge, color = Cream)
                Text("Full macros, saved to Mine", style = MaterialTheme.typography.bodySmall, color = Muted)
            }
            Box(
                Modifier.size(38.dp).clip(CircleShape).pressable(onClick = onDismiss).background(Color.White.copy(alpha = 0.06f)),
                contentAlignment = Alignment.Center
            ) { Icon(Icons.Filled.Close, contentDescription = "Close", tint = Muted, modifier = Modifier.size(18.dp)) }
        }
        Spacer(Modifier.height(14.dp))
        Column(
            Modifier.weight(1f, fill = false).verticalScroll(rememberScrollState()),
            verticalArrangement = Arrangement.spacedBy(10.dp)
        ) {
            KcalField(name, { name = it }, label = "Food name", modifier = Modifier.fillMaxWidth())
            Row(horizontalArrangement = Arrangement.spacedBy(10.dp)) {
                KcalField(serving, { serving = it }, label = "Serving", modifier = Modifier.weight(1f))
                KcalField(kcal, { kcal = it }, label = "Calories (kcal)", modifier = Modifier.weight(1f), keyboardType = KeyboardType.Number)
            }
            Row(horizontalArrangement = Arrangement.spacedBy(10.dp)) {
                KcalField(grams, { grams = it }, label = "Serving weight (g)", modifier = Modifier.weight(1f), keyboardType = KeyboardType.Decimal)
                Spacer(Modifier.weight(1f))
            }
            Eyebrow("Category")
            LazyRow(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                items(cats) { ch -> PillChip(ch, selected = cat == ch, onClick = { cat = ch }) }
            }
            Eyebrow("Macros per serving · optional")
            listOf(
                Triple("Protein g", p) { v: String -> p = v },
                Triple("Carbs g", c) { v: String -> c = v },
                Triple("Fat g", f) { v: String -> f = v },
                Triple("Fibre g", fibre) { v: String -> fibre = v },
                Triple("Sugar g", sugar) { v: String -> sugar = v },
                Triple("Sodium mg", sodium) { v: String -> sodium = v }
            ).chunked(3).forEach { row ->
                Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                    row.forEach { (label, value, set) ->
                        KcalField(value, set, label = label, modifier = Modifier.weight(1f), keyboardType = KeyboardType.Decimal)
                    }
                }
            }
        }
        Spacer(Modifier.height(14.dp))
        Row(horizontalArrangement = Arrangement.spacedBy(10.dp), verticalAlignment = Alignment.CenterVertically) {
            GhostPill("Cancel", onClick = onDismiss, modifier = Modifier.weight(1f))
            PrimaryPill("Save food", onClick = {
                val kcalInt = kcal.toIntOrNull()
                if (name.isBlank() || kcalInt == null || kcalInt <= 0) {
                    toast(ctx, "Give it a name and calories"); return@PrimaryPill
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
            }, modifier = Modifier.weight(1.35f), bg = Cream, fg = Ink)
        }
    }
}
