"""Public EXSOLU acceptance: 14 locales, five S0–S4 products.

The earlier 17+5 assortment is archival and must not be published.
"""
from pathlib import Path
import runpy

runpy.run_path(str(Path(__file__).with_name("check-redesign.py")), run_name="__main__")
