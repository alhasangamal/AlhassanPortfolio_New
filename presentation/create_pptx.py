"""
Generate Alhassan Gamal Portfolio Presentation (.pptx)
Matches the website's dark indigo/violet design system.
Enhanced version with clickable hyperlinks, polished visuals, and improved layout.
"""

from pptx import Presentation
from pptx.util import Inches, Pt, Emu
from pptx.dml.color import RGBColor
from pptx.enum.text import PP_ALIGN, MSO_ANCHOR
from pptx.enum.shapes import MSO_SHAPE
from pptx.oxml.ns import qn
import os, copy

# ═══════════ DESIGN TOKENS ═══════════
BG_DEEP      = RGBColor(0x03, 0x07, 0x12)
BG_CARD      = RGBColor(0x0B, 0x11, 0x20)
BG_SURFACE   = RGBColor(0x11, 0x18, 0x27)
PRIMARY      = RGBColor(0x63, 0x66, 0xF1)
PRIMARY_400  = RGBColor(0xA7, 0x8B, 0xFA)
PRIMARY_500  = RGBColor(0x8B, 0x5C, 0xF6)
PRIMARY_600  = RGBColor(0x7C, 0x3A, 0xED)
PRIMARY_900  = RGBColor(0x4C, 0x1D, 0x95)
CYAN         = RGBColor(0x06, 0xB6, 0xD4)
VIOLET       = RGBColor(0x8B, 0x5C, 0xF6)
INDIGO       = RGBColor(0x63, 0x66, 0xF1)
WHITE        = RGBColor(0xFF, 0xFF, 0xFF)
TEXT_LIGHT   = RGBColor(0xE2, 0xE8, 0xF0)
TEXT_DIM     = RGBColor(0x94, 0xA3, 0xB8)
TEXT_MUTED   = RGBColor(0x64, 0x74, 0x8B)
BORDER       = RGBColor(0x1F, 0x29, 0x37)
BORDER_GLOW  = RGBColor(0x2D, 0x30, 0x6B)
BADGE_BG     = RGBColor(0x1A, 0x15, 0x40)
BADGE_BORDER = RGBColor(0x3B, 0x32, 0x80)
CARD_HOVER   = RGBColor(0x0F, 0x15, 0x2A)

SLIDE_W = Inches(13.333)
SLIDE_H = Inches(7.5)

prs = Presentation()
prs.slide_width = SLIDE_W
prs.slide_height = SLIDE_H

# ═══════════ HELPER FUNCTIONS ═══════════

def set_slide_bg(slide, color=BG_DEEP):
    fill = slide.background.fill
    fill.solid()
    fill.fore_color.rgb = color

def add_shape(slide, left, top, width, height, fill_color=BG_CARD, border_color=BORDER, border_width=Pt(1)):
    shape = slide.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, left, top, width, height)
    shape.fill.solid()
    shape.fill.fore_color.rgb = fill_color
    if border_color:
        shape.line.color.rgb = border_color
        shape.line.width = border_width
    else:
        shape.line.fill.background()
    shape.shadow.inherit = False
    # Default corner radius
    shape.adjustments[0] = 0.05
    return shape

def add_textbox(slide, left, top, width, height, text, size=14, color=WHITE, bold=False,
                align=PP_ALIGN.LEFT, font='Inter', spacing_after=0):
    """Add a textbox with a single paragraph."""
    tb = slide.shapes.add_textbox(left, top, width, height)
    tf = tb.text_frame
    tf.word_wrap = True
    p = tf.paragraphs[0]
    p.text = text
    p.font.size = Pt(size)
    p.font.color.rgb = color
    p.font.bold = bold
    p.font.name = font
    p.alignment = align
    if spacing_after:
        p.space_after = Pt(spacing_after)
    return tb

def add_rich_textbox(slide, left, top, width, height):
    """Add an empty textbox and return text_frame for rich formatting."""
    tb = slide.shapes.add_textbox(left, top, width, height)
    tf = tb.text_frame
    tf.word_wrap = True
    return tf

def add_hyperlink_run(paragraph, text, url, size=11, color=PRIMARY_400, bold=True, font='Inter'):
    """Add a clickable hyperlink run to a paragraph."""
    run = paragraph.add_run()
    run.text = text
    run.font.size = Pt(size)
    run.font.color.rgb = color
    run.font.bold = bold
    run.font.name = font
    run.font.underline = True
    run.hyperlink.address = url
    return run

def add_plain_run(paragraph, text, size=11, color=TEXT_DIM, bold=False, font='Inter'):
    """Add a plain text run to a paragraph."""
    run = paragraph.add_run()
    run.text = text
    run.font.size = Pt(size)
    run.font.color.rgb = color
    run.font.bold = bold
    run.font.name = font
    return run

def add_accent_line(slide, left, top, width, color=PRIMARY):
    line = slide.shapes.add_shape(MSO_SHAPE.RECTANGLE, left, top, width, Pt(3))
    line.fill.solid()
    line.fill.fore_color.rgb = color
    line.line.fill.background()
    line.shadow.inherit = False
    return line

def add_decorative_orbs(slide):
    """Subtle colored background orbs for depth."""
    orb1 = slide.shapes.add_shape(MSO_SHAPE.OVAL, Inches(-2), Inches(-1.5), Inches(6), Inches(6))
    orb1.fill.solid()
    orb1.fill.fore_color.rgb = RGBColor(0x0E, 0x0D, 0x2A)
    orb1.line.fill.background()
    orb1.shadow.inherit = False

    orb2 = slide.shapes.add_shape(MSO_SHAPE.OVAL, Inches(9.5), Inches(3.5), Inches(6), Inches(6))
    orb2.fill.solid()
    orb2.fill.fore_color.rgb = RGBColor(0x06, 0x14, 0x22)
    orb2.line.fill.background()
    orb2.shadow.inherit = False

def add_top_accent_bar(slide):
    """Gradient-like accent bar at the top of every slide."""
    bar = slide.shapes.add_shape(MSO_SHAPE.RECTANGLE, Inches(0), Inches(0), SLIDE_W, Pt(4))
    bar.fill.solid()
    bar.fill.fore_color.rgb = PRIMARY
    bar.line.fill.background()
    bar.shadow.inherit = False

def add_badge(slide, left, top, text, w=Inches(2.4)):
    h = Inches(0.32)
    shape = add_shape(slide, left, top, w, h, fill_color=BADGE_BG, border_color=BADGE_BORDER)
    shape.adjustments[0] = 0.5  # full pill
    p = shape.text_frame.paragraphs[0]
    p.text = text
    p.font.size = Pt(8)
    p.font.color.rgb = PRIMARY_400
    p.font.bold = True
    p.font.name = 'Inter'
    p.alignment = PP_ALIGN.CENTER
    shape.text_frame.margin_top = Pt(3)
    shape.text_frame.margin_bottom = Pt(3)
    shape.text_frame.margin_left = Pt(8)
    shape.text_frame.margin_right = Pt(8)
    return shape

def add_slide_number(slide, num, total):
    tf = add_rich_textbox(slide, Inches(11.8), Inches(7.0), Inches(1.3), Inches(0.3))
    p = tf.paragraphs[0]
    p.alignment = PP_ALIGN.RIGHT
    add_plain_run(p, f"{num:02d}", size=9, color=WHITE, bold=True)
    add_plain_run(p, f" / {total:02d}", size=9, color=TEXT_MUTED)

def add_dot_bullet(slide, x, y, color=CYAN, size=Pt(7)):
    dot = slide.shapes.add_shape(MSO_SHAPE.OVAL, x, y, size, size)
    dot.fill.solid()
    dot.fill.fore_color.rgb = color
    dot.line.fill.background()
    dot.shadow.inherit = False
    return dot

TOTAL_SLIDES = 10


# ═══════════════════════════════════════════════════════════════════
# SLIDE 1: HERO / TITLE
# ═══════════════════════════════════════════════════════════════════
slide = prs.slides.add_slide(prs.slide_layouts[6])
set_slide_bg(slide)
add_decorative_orbs(slide)
add_top_accent_bar(slide)

# Center orb highlight
c_orb = slide.shapes.add_shape(MSO_SHAPE.OVAL, Inches(4), Inches(0.5), Inches(5.5), Inches(5.5))
c_orb.fill.solid()
c_orb.fill.fore_color.rgb = RGBColor(0x0C, 0x0A, 0x28)
c_orb.line.fill.background()
c_orb.shadow.inherit = False

add_badge(slide, Inches(5.45), Inches(1.0), "🧠  AI & DATA SPECIALIST")

add_textbox(slide, Inches(2), Inches(1.7), Inches(9.3), Inches(0.45),
            "Welcome, I'm", size=18, color=TEXT_DIM, align=PP_ALIGN.CENTER)

add_textbox(slide, Inches(1), Inches(2.2), Inches(11.3), Inches(1.1),
            "Alhassan Gamal", size=54, color=PRIMARY_400, bold=True,
            align=PP_ALIGN.CENTER, font='Plus Jakarta Sans')

add_textbox(slide, Inches(2), Inches(3.35), Inches(9.3), Inches(0.5),
            "Data Scientist & Strategic Analytics Expert", size=20,
            color=TEXT_LIGHT, bold=True, align=PP_ALIGN.CENTER)

add_textbox(slide, Inches(2.8), Inches(4.05), Inches(7.7), Inches(1.1),
            "Empowering organizations through data-driven intelligence. With 5+ years "
            "of experience in Machine Learning, Statistical Modeling, and Business Intelligence, "
            "I transform complex data into actionable insights that fuel innovation and strategic growth.",
            size=12, color=TEXT_DIM, align=PP_ALIGN.CENTER)

# ── Contact info with clickable links ──
# Email
tf = add_rich_textbox(slide, Inches(1.2), Inches(5.5), Inches(3.5), Inches(0.35))
p = tf.paragraphs[0]
add_plain_run(p, "📧  ", size=11, color=TEXT_MUTED)
add_hyperlink_run(p, "alhasangamal19@gmail.com", "mailto:alhasangamal19@gmail.com", size=10, color=PRIMARY_400)

# Phone
tf = add_rich_textbox(slide, Inches(5.0), Inches(5.5), Inches(3.5), Inches(0.35))
p = tf.paragraphs[0]
add_plain_run(p, "📱  ", size=11, color=TEXT_MUTED)
add_hyperlink_run(p, "(+968) 98054031", "tel:+96898054031", size=10, color=PRIMARY_400)
add_plain_run(p, "  •  ", size=10, color=TEXT_MUTED)
add_hyperlink_run(p, "(+20) 1033257024", "tel:+201033257024", size=10, color=PRIMARY_400)

# Location
tf = add_rich_textbox(slide, Inches(9.0), Inches(5.5), Inches(3), Inches(0.35))
p = tf.paragraphs[0]
add_plain_run(p, "📍  Muscat, Oman", size=10, color=TEXT_MUTED)

# Social links row with hyperlinks
tf = add_rich_textbox(slide, Inches(2.5), Inches(6.15), Inches(8.3), Inches(0.35))
p = tf.paragraphs[0]
p.alignment = PP_ALIGN.CENTER
add_hyperlink_run(p, "🔗 GitHub", "https://github.com/alhasangamal", size=11, color=PRIMARY_400, bold=True)
add_plain_run(p, "     •     ", size=11, color=TEXT_MUTED)
add_hyperlink_run(p, "🔗 LinkedIn", "https://www.linkedin.com/in/alhasan-gamal-480473173/", size=11, color=PRIMARY_400, bold=True)
add_plain_run(p, "     •     ", size=11, color=TEXT_MUTED)
add_hyperlink_run(p, "🔗 WhatsApp", "https://api.whatsapp.com/send?phone=201033257024", size=11, color=RGBColor(0x25, 0xD3, 0x66), bold=True)

# Download CV link
tf = add_rich_textbox(slide, Inches(4.5), Inches(6.7), Inches(4.3), Inches(0.35))
p = tf.paragraphs[0]
p.alignment = PP_ALIGN.CENTER
add_hyperlink_run(p, "📥  Download CV", "https://drive.google.com/uc?export=download&id=1AbiI9nVPUL48z1PP_Hwzg-ScGdtKi0YF",
                  size=12, color=CYAN, bold=True)

add_slide_number(slide, 1, TOTAL_SLIDES)


# ═══════════════════════════════════════════════════════════════════
# SLIDE 2: ABOUT / JOURNEY
# ═══════════════════════════════════════════════════════════════════
slide = prs.slides.add_slide(prs.slide_layouts[6])
set_slide_bg(slide)
add_decorative_orbs(slide)
add_top_accent_bar(slide)

add_badge(slide, Inches(0.8), Inches(0.55), "THE JOURNEY SO FAR")
add_textbox(slide, Inches(0.8), Inches(1.0), Inches(8), Inches(0.6),
            "Professional Evolution", size=36, color=WHITE, bold=True, font='Plus Jakarta Sans')
add_accent_line(slide, Inches(0.8), Inches(1.65), Inches(1.5), PRIMARY)

# Left - paragraphs with accent borders
para1_border = slide.shapes.add_shape(MSO_SHAPE.RECTANGLE, Inches(0.8), Inches(2.0), Pt(3), Inches(1.1))
para1_border.fill.solid()
para1_border.fill.fore_color.rgb = PRIMARY
para1_border.line.fill.background()
para1_border.shadow.inherit = False

add_textbox(slide, Inches(1.05), Inches(2.0), Inches(5.8), Inches(1.1),
            "A Computer Science graduate with an Advanced Diploma in AI & Machine Learning "
            "from the Information Technology Institute (ITI). With over 5 years of professional "
            "experience, I specialize in extracting high-value insights from complex datasets "
            "to drive strategic decision-making.",
            size=11, color=TEXT_DIM)

para2_border = slide.shapes.add_shape(MSO_SHAPE.RECTANGLE, Inches(0.8), Inches(3.25), Pt(3), Inches(0.9))
para2_border.fill.solid()
para2_border.fill.fore_color.rgb = CYAN
para2_border.line.fill.background()
para2_border.shadow.inherit = False

add_textbox(slide, Inches(1.05), Inches(3.25), Inches(5.8), Inches(0.9),
            "Successfully collaborated with startups and government entities, delivering "
            "data-driven solutions that optimize operations and foster innovation. My approach "
            "combines technical excellence with deep understanding of business objectives.",
            size=11, color=TEXT_DIM)

# Core skills with dot indicators
core_skills = ["Strategic Data Architecture", "Machine Learning Lifecycle",
               "Advanced Analytics & BI", "Process Automation (n8n)"]
for i, skill in enumerate(core_skills):
    col, row = i % 2, i // 2
    x = Inches(0.8 + col * 3.3)
    y = Inches(4.5 + row * 0.4)
    add_dot_bullet(slide, x, y + Pt(4), CYAN)
    add_textbox(slide, x + Pt(14), y, Inches(3.0), Inches(0.3),
                skill, size=8, color=TEXT_DIM, bold=True)

# Right - Stats cards (2x2)
stats = [
    ("20+", "Impactful Projects", "📊"),
    ("15+", "Global Collaborations", "🤝"),
    ("5+", "Years of Mastery", "🏆"),
    ("5+", "Production AI Models", "🧠"),
]
for i, (val, label, icon) in enumerate(stats):
    col, row = i % 2, i // 2
    x = Inches(7.6 + col * 2.6)
    y = Inches(1.8 + row * 2.6)
    card = add_shape(slide, x, y, Inches(2.4), Inches(2.3), fill_color=BG_CARD, border_color=BORDER)
    card.adjustments[0] = 0.08

    add_textbox(slide, x, y + Inches(0.25), Inches(2.4), Inches(0.5),
                icon, size=28, align=PP_ALIGN.CENTER)
    add_textbox(slide, x, y + Inches(0.85), Inches(2.4), Inches(0.55),
                val, size=34, color=WHITE, bold=True, align=PP_ALIGN.CENTER, font='Plus Jakarta Sans')
    add_textbox(slide, x + Inches(0.1), y + Inches(1.55), Inches(2.2), Inches(0.45),
                label.upper(), size=7, color=TEXT_MUTED, bold=True, align=PP_ALIGN.CENTER)

add_slide_number(slide, 2, TOTAL_SLIDES)


# ═══════════════════════════════════════════════════════════════════
# SLIDE 3: TRAINING & MENTORSHIP
# ═══════════════════════════════════════════════════════════════════
slide = prs.slides.add_slide(prs.slide_layouts[6])
set_slide_bg(slide)
add_decorative_orbs(slide)
add_top_accent_bar(slide)

add_badge(slide, Inches(0.8), Inches(0.55), "MENTORSHIP & LEADERSHIP")
add_textbox(slide, Inches(0.8), Inches(1.0), Inches(10), Inches(0.6),
            "Training Programs", size=36, color=WHITE, bold=True, font='Plus Jakarta Sans')
add_accent_line(slide, Inches(0.8), Inches(1.65), Inches(1.5), CYAN)
add_textbox(slide, Inches(0.8), Inches(1.85), Inches(9), Inches(0.4),
            "Since 2022, I've led training programs for several prestigious organizations",
            size=12, color=TEXT_DIM)

trainings = [
    ("01", "AI & Power BI Instructor", "SIG (Smart Investment Gateway), Oman"),
    ("02", "Power BI Instructor", "Salam Air, Oman"),
    ("03", "AI & Data Science Instructor", "Samsung Innovation Campus"),
    ("04", "Data Science Mentor", "Machiefy & Array"),
    ("05", "AI for Juniors", "Information Technology Institute (ITI), Egypt"),
]

for i, (num, title, org) in enumerate(trainings):
    y = Inches(2.5 + i * 0.95)
    card = add_shape(slide, Inches(0.8), y, Inches(11.7), Inches(0.8), fill_color=BG_CARD, border_color=BORDER)
    card.adjustments[0] = 0.08

    num_shape = add_shape(slide, Inches(1.05), y + Inches(0.13), Inches(0.52), Inches(0.52),
                          fill_color=PRIMARY, border_color=None)
    num_shape.adjustments[0] = 0.15
    p = num_shape.text_frame.paragraphs[0]
    p.text = num
    p.font.size = Pt(12)
    p.font.color.rgb = WHITE
    p.font.bold = True
    p.font.name = 'Inter'
    p.alignment = PP_ALIGN.CENTER
    num_shape.text_frame.margin_top = Pt(6)

    add_textbox(slide, Inches(1.8), y + Inches(0.1), Inches(8), Inches(0.35),
                title, size=15, color=WHITE, bold=True)
    add_textbox(slide, Inches(1.8), y + Inches(0.45), Inches(8), Inches(0.3),
                org, size=10, color=TEXT_DIM, bold=True)

add_slide_number(slide, 3, TOTAL_SLIDES)


# ═══════════════════════════════════════════════════════════════════
# SLIDE 4: EXPERIENCE
# ═══════════════════════════════════════════════════════════════════
slide = prs.slides.add_slide(prs.slide_layouts[6])
set_slide_bg(slide)
add_decorative_orbs(slide)
add_top_accent_bar(slide)

add_badge(slide, Inches(0.8), Inches(0.45), "CAREER TIMELINE")
add_textbox(slide, Inches(0.8), Inches(0.85), Inches(10), Inches(0.55),
            "Professional Experience", size=34, color=WHITE, bold=True, font='Plus Jakarta Sans')
add_accent_line(slide, Inches(0.8), Inches(1.45), Inches(1.5), PRIMARY)

experiences = [
    {
        "period": "2024 – Present", "title": "Data Scientist",
        "company": "National Centre for Statistics and Information", "location": "Muscat, Oman",
        "desc": "Leading advanced data analytics initiatives by delivering high-impact strategic reports.",
        "achs": [
            "Harmonized complex national datasets — 100% cross-sector integrity",
            "Engineered 5 foundational analytical frameworks for strategic directives",
            "Architected interactive public intelligence platforms",
            "90% improvement in data reliability through automated validation",
        ]
    },
    {
        "period": "2022 – 2024", "title": "Data Analyst",
        "company": "Al Ahly Tamkeen for Microfinance", "location": "Cairo, Egypt",
        "desc": "Orchestrated enterprise-level data modeling and QA initiatives, delivering real-time BI ecosystems.",
        "achs": [
            "Developed executive BI suites — 30% ↑ capital allocation efficiency",
            "Mission-critical ETL workflows with near-perfect data accuracy",
            "Advanced predictive modeling of borrower lifecycles",
        ]
    },
    {
        "period": "2020 – 2021", "title": "Data Analyst",
        "company": "Fresh Electric for Home Appliances", "location": "Cairo, Egypt",
        "desc": "Leveraged statistical modeling to optimize marketing ROI and market penetration trends.",
        "achs": [
            "Automated reporting pipelines — reclaimed 20+ hours/week",
            "Cross-channel marketing efficiency for 150+ distribution points",
            "Built interactive Power BI dashboards for real-time sales tracking",
        ]
    }
]

card_w = Inches(3.85)
x_gaps = [Inches(0.4), Inches(4.55), Inches(8.7)]

for i, exp in enumerate(experiences):
    x = x_gaps[i]
    y0 = Inches(1.7)
    card_h = Inches(5.5)
    card = add_shape(slide, x, y0, card_w, card_h, fill_color=BG_CARD, border_color=BORDER)
    card.adjustments[0] = 0.06

    # Top accent line
    accent_colors = [PRIMARY, CYAN, VIOLET]
    add_accent_line(slide, x, y0, card_w, accent_colors[i])

    # Period badge
    add_badge(slide, x + Inches(0.2), y0 + Inches(0.25), exp["period"], w=Inches(1.7))

    add_textbox(slide, x + Inches(0.2), y0 + Inches(0.7), Inches(3.4), Inches(0.35),
                exp["title"], size=17, color=WHITE, bold=True, font='Plus Jakarta Sans')
    add_textbox(slide, x + Inches(0.2), y0 + Inches(1.1), Inches(3.4), Inches(0.22),
                exp["company"], size=8, color=PRIMARY_400, bold=True)
    add_textbox(slide, x + Inches(0.2), y0 + Inches(1.32), Inches(3.4), Inches(0.22),
                f"📍 {exp['location']}", size=8, color=TEXT_MUTED)

    add_textbox(slide, x + Inches(0.2), y0 + Inches(1.65), Inches(3.4), Inches(0.7),
                exp["desc"], size=9, color=TEXT_DIM)

    add_textbox(slide, x + Inches(0.2), y0 + Inches(2.4), Inches(3.4), Inches(0.2),
                "KEY ACHIEVEMENTS:", size=7, color=accent_colors[i], bold=True)

    for j, ach in enumerate(exp["achs"]):
        ay = y0 + Inches(2.7 + j * 0.65)
        # Achievement bullet card
        ach_bg = add_shape(slide, x + Inches(0.15), ay, Inches(3.55), Inches(0.55),
                           fill_color=RGBColor(0x08, 0x0D, 0x18), border_color=RGBColor(0x15, 0x1C, 0x2D))
        ach_bg.adjustments[0] = 0.1
        add_dot_bullet(slide, x + Inches(0.3), ay + Pt(10), accent_colors[i])
        add_textbox(slide, x + Inches(0.55), ay + Inches(0.05), Inches(3.0), Inches(0.45),
                    ach, size=8, color=TEXT_DIM)

add_slide_number(slide, 4, TOTAL_SLIDES)


# ═══════════════════════════════════════════════════════════════════
# SLIDE 5: TECHNICAL SKILLS
# ═══════════════════════════════════════════════════════════════════
slide = prs.slides.add_slide(prs.slide_layouts[6])
set_slide_bg(slide)
add_decorative_orbs(slide)
add_top_accent_bar(slide)

add_badge(slide, Inches(0.8), Inches(0.45), "TECHNICAL ARSENAL")
add_textbox(slide, Inches(0.8), Inches(0.85), Inches(10), Inches(0.55),
            "Technical Skills", size=34, color=WHITE, bold=True, font='Plus Jakarta Sans')
add_accent_line(slide, Inches(0.8), Inches(1.45), Inches(1.5), VIOLET)

skill_categories = [
    ("💻  Programming", [("Python", 95), ("SQL", 92), ("C++", 70), ("Java", 70), ("R", 70)]),
    ("🧠  Machine Learning", [("Scikit-learn", 80), ("TensorFlow", 70), ("Keras", 70), ("PyTorch", 50)]),
    ("📊  Data Visualization", [("Power BI", 90), ("Matplotlib", 90), ("Plotly", 80), ("Tableau", 60)]),
    ("🗄️  Databases", [("SQL Server", 90), ("PostgreSQL", 80), ("MongoDB", 60), ("BigQuery", 60)]),
    ("☁️  Cloud Platforms", [("AWS", 70), ("Docker", 70)]),
    ("🔧  Tools & Frameworks", [("Jupyter", 95), ("Git", 80), ("Spark", 70), ("Airflow", 82), ("Flask", 88), ("n8n", 80)]),
]

for i, (cat_name, skills) in enumerate(skill_categories):
    col, row = i % 3, i // 3
    x = Inches(0.4 + col * 4.2)
    y = Inches(1.7 + row * 2.8)
    card_w = Inches(4.0)
    card_h = Inches(2.55)

    card = add_shape(slide, x, y, card_w, card_h, fill_color=BG_CARD, border_color=BORDER)
    card.adjustments[0] = 0.06

    # Category icon box
    icon_box = add_shape(slide, x + Inches(0.15), y + Inches(0.12), Inches(0.4), Inches(0.4),
                         fill_color=WHITE, border_color=None)
    icon_box.adjustments[0] = 0.15

    add_textbox(slide, x + Inches(0.65), y + Inches(0.12), Inches(3), Inches(0.35),
                cat_name, size=12, color=WHITE, bold=True)

    for j, (skill_name, level) in enumerate(skills):
        sy = y + Inches(0.6 + j * 0.32)

        add_textbox(slide, x + Inches(0.15), sy, Inches(1.15), Inches(0.2),
                    skill_name, size=7, color=TEXT_DIM, bold=True)

        # Bar background
        bar_x = x + Inches(1.35)
        bar_w = Inches(2.0)
        bar_h = Pt(7)
        bar_bg = slide.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, bar_x, sy + Pt(5), bar_w, bar_h)
        bar_bg.fill.solid()
        bar_bg.fill.fore_color.rgb = RGBColor(0x15, 0x1C, 0x2D)
        bar_bg.line.fill.background()
        bar_bg.shadow.inherit = False
        bar_bg.adjustments[0] = 0.5

        fill_w = int(bar_w * level / 100)
        if fill_w > 0:
            bar_fill = slide.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, bar_x, sy + Pt(5), fill_w, bar_h)
            bar_fill.fill.solid()
            bar_fill.fill.fore_color.rgb = PRIMARY
            bar_fill.line.fill.background()
            bar_fill.shadow.inherit = False
            bar_fill.adjustments[0] = 0.5

        add_textbox(slide, x + Inches(3.45), sy, Inches(0.4), Inches(0.2),
                    f"{level}%", size=7, color=PRIMARY_400, bold=True, align=PP_ALIGN.RIGHT)

add_slide_number(slide, 5, TOTAL_SLIDES)


# ═══════════════════════════════════════════════════════════════════
# SLIDE 6: TOOLS & CERTIFICATIONS
# ═══════════════════════════════════════════════════════════════════
slide = prs.slides.add_slide(prs.slide_layouts[6])
set_slide_bg(slide)
add_decorative_orbs(slide)
add_top_accent_bar(slide)

add_badge(slide, Inches(0.8), Inches(0.45), "TOOLS & RECOGNITION")
add_textbox(slide, Inches(0.8), Inches(0.85), Inches(10), Inches(0.55),
            "Tools & Certifications", size=34, color=WHITE, bold=True, font='Plus Jakarta Sans')
add_accent_line(slide, Inches(0.8), Inches(1.45), Inches(1.5), CYAN)

# Left — Tools
add_textbox(slide, Inches(0.8), Inches(1.9), Inches(4), Inches(0.35),
            "🔧  KEY TOOLS", size=13, color=WHITE, bold=True)

tools = ["Jupyter", "Git", "Apache Spark", "Airflow", "Flask", "SSMS", "SSIS", "n8n", "Power BI", "Docker"]
for i, tool in enumerate(tools):
    col, row = i % 5, i // 5
    x = Inches(0.8 + col * 1.18)
    y = Inches(2.45 + row * 0.55)
    chip = add_shape(slide, x, y, Inches(1.05), Inches(0.4), fill_color=BG_SURFACE, border_color=BORDER)
    chip.adjustments[0] = 0.5
    p = chip.text_frame.paragraphs[0]
    p.text = tool
    p.font.size = Pt(9)
    p.font.color.rgb = TEXT_LIGHT
    p.font.bold = True
    p.font.name = 'Inter'
    p.alignment = PP_ALIGN.CENTER
    chip.text_frame.margin_top = Pt(4)
    chip.text_frame.margin_bottom = Pt(4)

# Core skills with dot indicators
core_skills = ["Strategic Data Architecture", "Machine Learning Lifecycle",
               "Advanced Analytics & BI", "Process Automation (n8n)"]
for i, skill in enumerate(core_skills):
    x = Inches(0.8 + (i % 2) * 3.0)
    y = Inches(3.8 + (i // 2) * 0.4)
    add_dot_bullet(slide, x, y + Pt(4), CYAN)
    add_textbox(slide, x + Pt(14), y, Inches(2.8), Inches(0.3),
                skill, size=8, color=TEXT_DIM, bold=True)

# Right — Certifications
add_textbox(slide, Inches(7), Inches(1.9), Inches(5), Inches(0.35),
            "🏆  CERTIFICATIONS", size=13, color=WHITE, bold=True)

certs = [
    ("AWS Certified Machine Learning Specialty", "Amazon Web Services", "2022"),
    ("Data Science Foundations Specialization", "IBM", "2022"),
    ("Deep Learning Specialization", "Coursera", "2022"),
    ("Machine Learning Engineer Nanodegree", "Udacity", "2019"),
]

for i, (name, issuer, year) in enumerate(certs):
    y = Inches(2.4 + i * 1.15)
    card = add_shape(slide, Inches(7), y, Inches(5.5), Inches(1.0), fill_color=BG_CARD, border_color=BORDER)
    card.adjustments[0] = 0.08

    # Trophy icon bg
    trophy_bg = add_shape(slide, Inches(7.2), y + Inches(0.15), Inches(0.6), Inches(0.65),
                          fill_color=RGBColor(0x14, 0x10, 0x30), border_color=None)
    trophy_bg.adjustments[0] = 0.2
    add_textbox(slide, Inches(7.2), y + Inches(0.18), Inches(0.6), Inches(0.5),
                "🏆", size=22, align=PP_ALIGN.CENTER)

    add_textbox(slide, Inches(7.95), y + Inches(0.12), Inches(4.3), Inches(0.3),
                name, size=11, color=WHITE, bold=True)

    # Issuer + Year
    tf = add_rich_textbox(slide, Inches(7.95), y + Inches(0.48), Inches(4.3), Inches(0.3))
    p = tf.paragraphs[0]
    add_plain_run(p, issuer, size=8, color=PRIMARY_400, bold=True)
    add_plain_run(p, f"  •  {year}", size=8, color=TEXT_MUTED)

add_slide_number(slide, 6, TOTAL_SLIDES)


# ═══════════════════════════════════════════════════════════════════
# SLIDE 7: KEY PROJECTS (ML/DL)
# ═══════════════════════════════════════════════════════════════════
slide = prs.slides.add_slide(prs.slide_layouts[6])
set_slide_bg(slide)
add_decorative_orbs(slide)
add_top_accent_bar(slide)

add_badge(slide, Inches(0.8), Inches(0.45), "FEATURED WORK")
add_textbox(slide, Inches(0.8), Inches(0.85), Inches(10), Inches(0.55),
            "Key Projects — ML & Deep Learning", size=34, color=WHITE, bold=True, font='Plus Jakarta Sans')
add_accent_line(slide, Inches(0.8), Inches(1.45), Inches(1.5), VIOLET)

ml_projects = [
    ("Deep Learning", "ASL Recognition System",
     "Real-time ASL hand gesture recognition with 94% accuracy.\nCNN + Computer Vision for instant translation.",
     "https://github.com/alhasangamal"),
    ("Machine Learning", "Appliance Energy Prediction",
     "Gradient boosting regression model to forecast energy needs.\nAchieved R² score of 0.85.",
     "https://github.com/alhasangamal"),
    ("Deep Learning", "Image Colorization (U-Net & GAN)",
     "Colorize grayscale images using U-Net + GAN architectures.\nTensorFlow and Keras, image-to-image translation.",
     None),
    ("Deep Learning", "Distracted Driver Detection",
     "CNN-based image classification for real-time driver\ndistraction monitoring & road safety.",
     None),
    ("Automation", "AI Hunter Job Agent",
     "AI-powered job search agent built with n8n.\nFinds latest Data & AI roles automatically.",
     None),
    ("Deep Learning", "Head Pose Estimation",
     "CNN-based regression model to estimate head pose\nangles from images.",
     None),
]

for i, (tag, title, desc, link) in enumerate(ml_projects):
    col, row = i % 3, i // 3
    x = Inches(0.4 + col * 4.2)
    y = Inches(1.75 + row * 2.7)
    card_w = Inches(4.0)
    card_h = Inches(2.45)

    is_featured = (i == 0)
    fill = RGBColor(0x0E, 0x10, 0x2E) if is_featured else BG_CARD
    bdr = BORDER_GLOW if is_featured else BORDER
    card = add_shape(slide, x, y, card_w, card_h, fill_color=fill, border_color=bdr)
    card.adjustments[0] = 0.06

    if is_featured:
        add_accent_line(slide, x, y, card_w, PRIMARY)

    # Tag pill
    tag_pill = add_shape(slide, x + Inches(0.2), y + Inches(0.2), Inches(1.3), Inches(0.25),
                         fill_color=BADGE_BG, border_color=None)
    tag_pill.adjustments[0] = 0.5
    p = tag_pill.text_frame.paragraphs[0]
    p.text = tag.upper()
    p.font.size = Pt(6)
    p.font.color.rgb = PRIMARY_400
    p.font.bold = True
    p.alignment = PP_ALIGN.CENTER
    tag_pill.text_frame.margin_top = Pt(3)
    tag_pill.text_frame.margin_bottom = Pt(3)

    add_textbox(slide, x + Inches(0.2), y + Inches(0.55), Inches(3.5), Inches(0.35),
                title, size=13, color=WHITE, bold=True)
    add_textbox(slide, x + Inches(0.2), y + Inches(1.0), Inches(3.5), Inches(0.9),
                desc, size=9, color=TEXT_DIM)

    # GitHub link if available
    if link:
        tf2 = add_rich_textbox(slide, x + Inches(0.2), y + Inches(2.0), Inches(3.5), Inches(0.3))
        p2 = tf2.paragraphs[0]
        add_hyperlink_run(p2, "🔗 View Source Code", link, size=8, color=CYAN)

add_slide_number(slide, 7, TOTAL_SLIDES)


# ═══════════════════════════════════════════════════════════════════
# SLIDE 8: BI & ANALYTICS PROJECTS
# ═══════════════════════════════════════════════════════════════════
slide = prs.slides.add_slide(prs.slide_layouts[6])
set_slide_bg(slide)
add_decorative_orbs(slide)
add_top_accent_bar(slide)

add_badge(slide, Inches(0.8), Inches(0.45), "BUSINESS INTELLIGENCE")
add_textbox(slide, Inches(0.8), Inches(0.85), Inches(10), Inches(0.55),
            "BI & Analytics Projects", size=34, color=WHITE, bold=True, font='Plus Jakarta Sans')
add_accent_line(slide, Inches(0.8), Inches(1.45), Inches(1.5), CYAN)

bi_projects = [
    ("Visualization", "Women in the Sultanate of Oman",
     "Bilingual reports (AR & EN): Population, Health,\nEducation, Labor Market, Social & Political Participation.",
     "https://data.gov.om/"),
    ("Web Scraping", "Omani Population Clock",
     "Automated pipeline: Selenium → SQL Server → Power BI.\n2,100+ daily records. Reduced manual effort by 90%.",
     None),
    ("Visualization", "Lamborghini BI Performance",
     "Power BI dashboard inspired by luxury supercar\naesthetics for performance analytics.",
     None),
    ("Analytics", "BMW Sales Dashboard",
     "Revenue trends, top-selling models, and quantity\nanalysis with real-time KPIs.",
     None),
    ("Analytics", "Hospital ER Operations",
     "Tracking patient volume, wait times, satisfaction.\nPeak-hour trends & departmental bottlenecks.",
     None),
    ("Analytics", "IT Operations & Service Quality",
     "SLA compliance tracking, ticket resolution efficiency,\nand resource allocation optimization.",
     None),
]

for i, (tag, title, desc, link) in enumerate(bi_projects):
    col, row = i % 3, i // 3
    x = Inches(0.4 + col * 4.2)
    y = Inches(1.75 + row * 2.7)
    card_w = Inches(4.0)
    card_h = Inches(2.45)

    is_featured = (i == 0)
    fill = RGBColor(0x06, 0x12, 0x20) if is_featured else BG_CARD
    bdr = RGBColor(0x0E, 0x35, 0x45) if is_featured else BORDER
    card = add_shape(slide, x, y, card_w, card_h, fill_color=fill, border_color=bdr)
    card.adjustments[0] = 0.06

    if is_featured:
        add_accent_line(slide, x, y, card_w, CYAN)

    tag_pill = add_shape(slide, x + Inches(0.2), y + Inches(0.2), Inches(1.3), Inches(0.25),
                         fill_color=RGBColor(0x06, 0x14, 0x22), border_color=None)
    tag_pill.adjustments[0] = 0.5
    p = tag_pill.text_frame.paragraphs[0]
    p.text = tag.upper()
    p.font.size = Pt(6)
    p.font.color.rgb = CYAN
    p.font.bold = True
    p.alignment = PP_ALIGN.CENTER
    tag_pill.text_frame.margin_top = Pt(3)
    tag_pill.text_frame.margin_bottom = Pt(3)

    add_textbox(slide, x + Inches(0.2), y + Inches(0.55), Inches(3.5), Inches(0.35),
                title, size=13, color=WHITE, bold=True)
    add_textbox(slide, x + Inches(0.2), y + Inches(1.0), Inches(3.5), Inches(0.9),
                desc, size=9, color=TEXT_DIM)

    if link:
        tf2 = add_rich_textbox(slide, x + Inches(0.2), y + Inches(2.0), Inches(3.5), Inches(0.3))
        p2 = tf2.paragraphs[0]
        add_hyperlink_run(p2, "🔗 View Live", link, size=8, color=CYAN)

add_slide_number(slide, 8, TOTAL_SLIDES)


# ═══════════════════════════════════════════════════════════════════
# SLIDE 9: KEY SOLUTIONS
# ═══════════════════════════════════════════════════════════════════
slide = prs.slides.add_slide(prs.slide_layouts[6])
set_slide_bg(slide)
add_decorative_orbs(slide)
add_top_accent_bar(slide)

add_badge(slide, Inches(0.8), Inches(0.45), "WHAT I DELIVER")
add_textbox(slide, Inches(0.8), Inches(0.85), Inches(10), Inches(0.55),
            "Key Solutions", size=34, color=WHITE, bold=True, font='Plus Jakarta Sans')
add_accent_line(slide, Inches(0.8), Inches(1.45), Inches(1.5), PRIMARY)

solutions = [
    ("🧠", "AI Strategy & ML",
     "End-to-end ML pipeline design, from data\ningestion to deployment and monitoring."),
    ("📊", "Advanced Analytics",
     "Deep-dive analytical frameworks that surface\nhidden patterns and drive actionable BI."),
    ("🔮", "Statistical Foresight",
     "Predictive modeling & forecasting to anticipate\nmarket shifts and business outcomes."),
    ("💡", "Decision Intelligence",
     "Executive dashboards & BI ecosystems that\nempower leadership with real-time foresight."),
    ("⚡", "Intelligent Automation",
     "Process automation using n8n, Airflow, and\ncustom Python pipelines to eliminate tasks."),
]

# First row: 3 cards, second row: 2 cards (centered)
positions = [
    (Inches(0.4), Inches(1.8)),   (Inches(4.55), Inches(1.8)),  (Inches(8.7), Inches(1.8)),
    (Inches(2.5), Inches(4.6)),   (Inches(6.65), Inches(4.6)),
]

for i, (icon, title, desc) in enumerate(solutions):
    x, y = positions[i]
    card_w, card_h = Inches(3.85), Inches(2.4)
    card = add_shape(slide, x, y, card_w, card_h, fill_color=BG_CARD, border_color=BORDER)
    card.adjustments[0] = 0.08

    add_textbox(slide, x + Inches(0.3), y + Inches(0.2), Inches(1), Inches(0.55),
                icon, size=32, align=PP_ALIGN.LEFT)
    add_textbox(slide, x + Inches(0.3), y + Inches(0.75), Inches(3.2), Inches(0.35),
                title, size=14, color=WHITE, bold=True)

    # Separator line
    sep = slide.shapes.add_shape(MSO_SHAPE.RECTANGLE,
                                 x + Inches(0.3), y + Inches(1.15), Inches(0.8), Pt(2))
    sep.fill.solid()
    sep.fill.fore_color.rgb = PRIMARY
    sep.line.fill.background()
    sep.shadow.inherit = False

    add_textbox(slide, x + Inches(0.3), y + Inches(1.3), Inches(3.2), Inches(0.95),
                desc, size=10, color=TEXT_DIM)

add_slide_number(slide, 9, TOTAL_SLIDES)


# ═══════════════════════════════════════════════════════════════════
# SLIDE 10: CONTACT / CTA
# ═══════════════════════════════════════════════════════════════════
slide = prs.slides.add_slide(prs.slide_layouts[6])
set_slide_bg(slide)
add_decorative_orbs(slide)
add_top_accent_bar(slide)

# Extra center glow
c_orb = slide.shapes.add_shape(MSO_SHAPE.OVAL, Inches(3.5), Inches(0), Inches(6.5), Inches(6.5))
c_orb.fill.solid()
c_orb.fill.fore_color.rgb = RGBColor(0x0C, 0x0A, 0x25)
c_orb.line.fill.background()
c_orb.shadow.inherit = False

add_badge(slide, Inches(5.5), Inches(0.8), "LET'S CONNECT")

add_textbox(slide, Inches(2), Inches(1.35), Inches(9.3), Inches(0.8),
            "Start the Conversation", size=46, color=WHITE, bold=True,
            align=PP_ALIGN.CENTER, font='Plus Jakarta Sans')

add_textbox(slide, Inches(2.5), Inches(2.35), Inches(8.3), Inches(0.7),
            "Transforming data into your next strategic advantage. I'm ready to help you "
            "architect an AI ecosystem that delivers measurable ROI.",
            size=13, color=TEXT_DIM, align=PP_ALIGN.CENTER)

# Contact cards with clickable links
contact_items = [
    ("📧", "EMAIL", "alhasangamal19@gmail.com", "mailto:alhasangamal19@gmail.com", PRIMARY),
    ("📱", "PHONE", "(+968) 98054031  •  (+20) 1033257024", "tel:+96898054031", CYAN),
    ("📍", "LOCATION", "Muscat, Oman", None, VIOLET),
]

for i, (icon, label, value, url, color) in enumerate(contact_items):
    x = Inches(0.8 + i * 4.0)
    y = Inches(3.5)
    card = add_shape(slide, x, y, Inches(3.7), Inches(1.1), fill_color=BG_CARD, border_color=BORDER)
    card.adjustments[0] = 0.08

    # Icon circle
    icon_circle = add_shape(slide, x + Inches(0.2), y + Inches(0.2), Inches(0.6), Inches(0.6),
                            fill_color=color, border_color=None)
    icon_circle.adjustments[0] = 0.5
    add_textbox(slide, x + Inches(0.2), y + Inches(0.2), Inches(0.6), Inches(0.55),
                icon, size=18, align=PP_ALIGN.CENTER)

    add_textbox(slide, x + Inches(0.95), y + Inches(0.18), Inches(2.5), Inches(0.2),
                label, size=7, color=TEXT_MUTED, bold=True)

    if url:
        tf = add_rich_textbox(slide, x + Inches(0.95), y + Inches(0.42), Inches(2.5), Inches(0.45))
        p = tf.paragraphs[0]
        add_hyperlink_run(p, value, url, size=10, color=WHITE, bold=True)
    else:
        add_textbox(slide, x + Inches(0.95), y + Inches(0.42), Inches(2.5), Inches(0.45),
                    value, size=10, color=WHITE, bold=True)

# Social links with clickable hyperlinks
social_links = [
    ("🔗 GitHub", "https://github.com/alhasangamal"),
    ("🔗 LinkedIn", "https://www.linkedin.com/in/alhasan-gamal-480473173/"),
    ("🔗 WhatsApp", "https://api.whatsapp.com/send?phone=201033257024"),
]

tf = add_rich_textbox(slide, Inches(2), Inches(5.1), Inches(9.3), Inches(0.4))
p = tf.paragraphs[0]
p.alignment = PP_ALIGN.CENTER
for j, (label, url) in enumerate(social_links):
    link_color = RGBColor(0x25, 0xD3, 0x66) if "WhatsApp" in label else PRIMARY_400
    add_hyperlink_run(p, label, url, size=12, color=link_color, bold=True)
    if j < len(social_links) - 1:
        add_plain_run(p, "     •     ", size=12, color=TEXT_MUTED)

# Download CV
tf = add_rich_textbox(slide, Inches(4), Inches(5.7), Inches(5.3), Inches(0.4))
p = tf.paragraphs[0]
p.alignment = PP_ALIGN.CENTER
add_hyperlink_run(p, "📥  Download My CV",
                  "https://drive.google.com/uc?export=download&id=1AbiI9nVPUL48z1PP_Hwzg-ScGdtKi0YF",
                  size=14, color=CYAN, bold=True)

# Footer
add_textbox(slide, Inches(2), Inches(6.7), Inches(9.3), Inches(0.4),
            "Crafted with ❤️  —  AI & Data Strategy  •  System V1.2.0  •  © 2026 All rights reserved.",
            size=9, color=TEXT_MUTED, align=PP_ALIGN.CENTER)

add_slide_number(slide, 10, TOTAL_SLIDES)


# ═══════════════════════════════════════════════════════════════════
# SAVE
# ═══════════════════════════════════════════════════════════════════
output_path = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'Alhassan_Gamal_Portfolio.pptx')
prs.save(output_path)
print(f"✅ Presentation saved: {output_path}")
print(f"   Total slides: {TOTAL_SLIDES}")
print(f"   File size: {os.path.getsize(output_path) / 1024:.0f} KB")
