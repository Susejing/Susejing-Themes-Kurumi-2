// Pantalla «Aplicar tema» de Susejing Kurumi Part 2 — con portadas
const THEMES = [
  { id: "kurumi-lingerie", nombre: "Kurumi • Intimate", cover: "https://raw.githubusercontent.com/Susejing-Themes-Kurumi-2/main/46.webp" },
  { id: "kurumi-duo-white", nombre: "Kurumi • With Origami", cover: "https://raw.githubusercontent.com/Susejing-Themes-Kurumi-2/main/41.webp" },
  { id: "kurumi-bed-clock", nombre: "Kurumi • Time Bed", cover: "https://raw.githubusercontent.com/Susejing-Themes-Kurumi-2/main/34.webp" },
  { id: "kurumi-clock-angle", nombre: "Kurumi • Clock Angle", cover: "https://raw.githubusercontent.com/Susejing-Themes-Kurumi-2/main/33.webp" },
  { id: "kurumi-closeup", nombre: "Kurumi • Close Portrait", cover: "https://raw.githubusercontent.com/Susejing-Themes-Kurumi-2/main/18.webp" },
  { id: "kurumi-pointing", nombre: "Kurumi • Pointing", cover: "https://raw.githubusercontent.com/Susejing-Themes-Kurumi-2/main/17.webp" },
  { id: "kurumi-duo-school", nombre: "Kurumi • School Duo", cover: "https://raw.githubusercontent.com/Susejing-Themes-Kurumi-2/main/14.webp" },
  { id: "kurumi-cat", nombre: "Kurumi • Cat Form", cover: "https://raw.githubusercontent.com/Susejing-Themes-Kurumi-2/main/13.webp" },
];
const PACK_TITLE = "Susejing Kurumi 2";
const GALLERY_REPO = "Susejing/Susejing-Gallery";

function isEs(lang) {
  return String(lang || kino.lang || "es").toLowerCase().indexOf("en") !== 0;
}

function themeCards(activeTheme, es) {
  return THEMES.map(function (t) {
    var on = activeTheme === t.id;
    var kids = [];
    if (t.cover) {
      kids.push({ type: "Image", url: t.cover, aspect: "16:9", fit: "cover", key: "cover_" + t.id });
    }
    kids.push({ type: "Row", mainAxisAlignment: "spaceBetween", crossAxisAlignment: "center", children: [
      { type: "Text", text: t.nombre, style: "h3" },
      { type: "Text", text: on ? (es ? "Activo" : "Active") : "", style: "caption", color: "primary" }
    ] });
    kids.push({
      type: "ElevatedButton",
      labelText: on ? (es ? "Volver al tema de Kino" : "Back to Kino theme") : (es ? "Aplicar tema" : "Apply theme"),
      labelTextEn: on ? "Back to Kino theme" : "Apply theme",
      onPressed: { go: { useTheme: { theme: on ? null : t.id } } }
    });
    return { type: "Card", key: "t_" + t.id, children: [{ type: "Column", padding: 14, gap: 8, children: kids }] };
  });
}

export async function screen(ctx) {
  var es = isEs(ctx && ctx.lang);
  var active = (ctx && ctx.activeTheme) || null;
  var children = [
    { type: "Text", text: es ? "Toca Aplicar para usar el tema en toda la app. Tambien en Ajustes > Apariencia." : "Tap Apply to use the theme across the app. Also in Settings > Appearance.", style: "body", color: "muted" }
  ].concat(themeCards(active, es));
  children.push({
    type: "OutlinedButton", icon: "image",
    labelText: es ? "Volver a Susejing Gallery" : "Back to Susejing Gallery",
    labelTextEn: "Back to Susejing Gallery",
    onPressed: { go: { plugin: { repo: GALLERY_REPO } } }
  });
  return {
    type: "Scaffold",
    appBar: { type: "AppBar", mergeWithKinoBar: true, dense: true, title: PACK_TITLE,
      leading: { type: "IconButton", icon: "close", labelText: es ? "Cerrar" : "Close", onPressed: { close: true } } },
    body: { type: "SingleChildScrollView", children: [{ type: "Column", padding: 16, gap: 12, children: children }] }
  };
}

export async function screenEvent(ctx) {
  if (ctx && ctx.name === "open") return { state: {} };
  return null;
}
