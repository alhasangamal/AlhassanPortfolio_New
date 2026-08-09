import json
import time
from selenium import webdriver
from selenium.webdriver.chrome.service import Service
from selenium.webdriver.chrome.options import Options
from webdriver_manager.chrome import ChromeDriverManager
from bs4 import BeautifulSoup
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib import colors
from reportlab.lib.units import inch
from reportlab.platypus import SimpleDocTemplate
from reportlab.platypus import Paragraph
from reportlab.platypus import Spacer
from reportlab.lib.styles import getSampleStyleSheet
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.pdfbase import pdfmetrics

URL = "https://alhassanprortfolio.netlify.app/"

# ==============================
# 1️⃣ Launch Headless Chrome
# ==============================

chrome_options = Options()
chrome_options.add_argument("--headless")
chrome_options.add_argument("--no-sandbox")
chrome_options.add_argument("--disable-dev-shm-usage")

driver = webdriver.Chrome(service=Service(ChromeDriverManager().install()), options=chrome_options)
driver.get(URL)

time.sleep(5)  # wait for JS to load

# ==============================
# 2️⃣ Extract Rendered HTML
# ==============================

html = driver.page_source
driver.quit()

soup = BeautifulSoup(html, "html.parser")

# Extract all visible text
text_content = soup.get_text(separator="\n", strip=True)

# ==============================
# 3️⃣ Save TXT
# ==============================

with open("portfolio_text.txt", "w", encoding="utf-8") as f:
    f.write(text_content)

print("✅ TXT saved")

# ==============================
# 4️⃣ Save JSON (Structured Basic)
# ==============================

data = {
    "url": URL,
    "content": text_content
}

with open("portfolio_data.json", "w", encoding="utf-8") as f:
    json.dump(data, f, ensure_ascii=False, indent=4)

print("✅ JSON saved")

# ==============================
# 5️⃣ Save PDF (NotebookLM Ready)
# ==============================

doc = SimpleDocTemplate("portfolio.pdf")
styles = getSampleStyleSheet()
elements = []

for line in text_content.split("\n"):
    elements.append(Paragraph(line, styles["Normal"]))
    elements.append(Spacer(1, 0.2 * inch))

doc.build(elements)

print("✅ PDF saved")
