import tempfile
import unittest
from pathlib import Path

from scripts.validate_project import validate_project_data


class ProjectValidationTests(unittest.TestCase):
    def setUp(self):
        self.temp = tempfile.TemporaryDirectory()
        self.project_dir = Path(self.temp.name)
        (self.project_dir / "assets").mkdir()
        (self.project_dir / "assets" / "voice.wav").write_bytes(b"fixture")
        self.data = {
            "schemaVersion": "1.0",
            "id": "unit-test",
            "fps": 30,
            "durationMs": 6000,
            "direction": "rtl",
            "narration": {"text": "يَبْدَأُ الطَّلَبُ مِنْ جِهَازِكَ."},
            "audio": {"file": "assets/voice.wav", "format": "wav"},
            "subtitles": {
                "language": "ar",
                "direction": "rtl",
                "diacritics": "none",
                "cues": [
                    {"id": "a", "startMs": 250, "endMs": 1900, "text": "يبدأ الطلب من جهازك."},
                    {"id": "b", "startMs": 2000, "endMs": 3900, "text": "يمر عبر الشبكة إلى الخادم."},
                ],
            },
        }
        self.audio_metadata = {
            "streams": [{
                "codec_type": "audio",
                "codec_name": "pcm_s16le",
                "sample_rate": "48000",
                "channels": 1,
            }],
            "format": {"duration": "6.000000"},
        }

    def tearDown(self):
        self.temp.cleanup()

    def errors(self, data=None, metadata=None):
        return validate_project_data(
            data or self.data,
            self.project_dir,
            metadata or self.audio_metadata,
        )

    def test_valid_arabic_project_passes(self):
        self.assertEqual(self.errors(), [])

    def test_subtitles_must_not_contain_diacritics(self):
        data = {**self.data, "subtitles": {**self.data["subtitles"], "cues": [
            {"id": "a", "startMs": 250, "endMs": 1900, "text": "يَبْدَأُ الطلب من جهازك."}
        ]}}
        self.assertTrue(any("Arabic diacritics" in error for error in self.errors(data)))

    def test_overlapping_subtitles_are_rejected(self):
        data = {**self.data, "subtitles": {**self.data["subtitles"], "cues": [
            {"id": "a", "startMs": 250, "endMs": 2200, "text": "يبدأ الطلب من جهازك."},
            {"id": "b", "startMs": 2000, "endMs": 3900, "text": "يمر عبر الشبكة إلى الخادم."},
        ]}}
        self.assertTrue(any("overlaps" in error for error in self.errors(data)))

    def test_subtitle_cannot_exceed_project_duration(self):
        data = {**self.data, "subtitles": {**self.data["subtitles"], "cues": [
            {"id": "a", "startMs": 5000, "endMs": 6500, "text": "يعود الرد إلى جهازك."}
        ]}}
        self.assertTrue(any("after project duration" in error for error in self.errors(data)))

    def test_narration_requires_48khz_pcm(self):
        metadata = {
            "streams": [{
                "codec_type": "audio",
                "codec_name": "aac",
                "sample_rate": "44100",
                "channels": 2,
            }],
            "format": {"duration": "6.0"},
        }
        errors = self.errors(metadata=metadata)
        self.assertTrue(any("PCM" in error for error in errors))
        self.assertTrue(any("48000 Hz" in error for error in errors))


if __name__ == "__main__":
    unittest.main()
