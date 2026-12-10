import json, unittest
from pathlib import Path
from scripts.validate_motion_timeline import validate
DATA=json.loads(Path("projects/internet-motion-poc/timeline.json").read_text(encoding="utf-8"))
class MotionTimelineTests(unittest.TestCase):
 def test_fixture_is_valid(self): self.assertEqual(validate(DATA),[])
 def test_rejects_overlapping_subtitles(self):
  d=json.loads(json.dumps(DATA)); d["subtitleCues"][1]["startMs"]=2000
  self.assertTrue(any("overlaps" in e for e in validate(d)))
 def test_rejects_out_of_bounds_events(self):
  d=json.loads(json.dumps(DATA)); d["events"][0]["endMs"]=12000
  self.assertTrue(any("exceeds duration" in e for e in validate(d)))
 def test_rejects_vowelled_subtitles(self):
  d=json.loads(json.dumps(DATA)); d["subtitleCues"][0]["text"]="يَبْدَأُ"
  self.assertTrue(any("diacritics" in e for e in validate(d)))
if __name__=="__main__": unittest.main()
