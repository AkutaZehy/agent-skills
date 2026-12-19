#!/usr/bin/env python3
import pathlib
import subprocess
import sys
import tempfile
import unittest

SCRIPT = pathlib.Path(__file__).with_name('memory-index.py')


class EssentialMemoryIndexTest(unittest.TestCase):
    def test_native_index_and_filtered_view_have_separate_owners(self):
        with tempfile.TemporaryDirectory() as directory:
            root = pathlib.Path(directory)
            memory = root / 'memory'
            memory.mkdir()
            native = memory / 'MEMORY.md'
            native.write_text('- [native](native.md) — project context\n', encoding='utf-8')
            original = native.read_bytes()
            for name, kind, status in (
                ('feedback-rule', 'feedback', ''),
                ('user-preference', 'user', ''),
                ('project-fact', 'project', ''),
                ('closed-rule', 'feedback', '  status: closed\n'),
            ):
                (memory / (name + '.md')).write_text(
                    f'---\nname: {name}\ndescription: Current {name}\nmetadata:\n  type: {kind}\n{status}---\n',
                    encoding='utf-8',
                )

            def run(*flags):
                return subprocess.run(
                    [sys.executable, str(SCRIPT), '--dir', str(memory), *flags],
                    capture_output=True, encoding='utf-8', errors='strict',
                )

            essential = root / 'memory-essential-index.md'
            before = run('--check')
            self.assertEqual(before.returncode, 1, before.stderr)
            preview = run('--dry-run')
            self.assertEqual(preview.returncode, 0, preview.stderr)
            self.assertFalse(essential.exists())
            self.assertIn('(memory/feedback-rule.md)', preview.stdout)
            self.assertIn('(memory/user-preference.md)', preview.stdout)
            self.assertNotIn('project-fact.md', preview.stdout)
            self.assertNotIn('closed-rule.md', preview.stdout)
            result = run()
            self.assertEqual(result.returncode, 0, result.stderr)
            self.assertEqual(native.read_bytes(), original)
            self.assertEqual(essential.read_text(encoding='utf-8'), preview.stdout)
            self.assertEqual(run('--check').returncode, 0)

    def test_explicit_directory_names_keep_distinct_views_and_links(self):
        with tempfile.TemporaryDirectory() as directory:
            root = pathlib.Path(directory)
            for name in ('first', 'second'):
                memory = root / name
                memory.mkdir()
                (memory / (name + '.md')).write_text(
                    f'---\nname: {name}\nmetadata:\n  type: user\n---\n',
                    encoding='utf-8',
                )
                result = subprocess.run(
                    [sys.executable, '-X', 'utf8', str(SCRIPT), '--dir', str(memory)],
                    capture_output=True, encoding='utf-8',
                )
                self.assertEqual(result.returncode, 0, result.stderr)
                view = root / (name + '-essential-index.md')
                self.assertTrue(view.is_file())
                self.assertIn(f'({name}/{name}.md)', view.read_text(encoding='utf-8'))


if __name__ == '__main__':
    unittest.main()
