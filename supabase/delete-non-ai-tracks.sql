-- Permanently removes every technical track except AI Automation.
-- Deleting a track cascades to its projects (projects.track_slug references tracks.slug).

delete from public.projects
where track_slug <> 'ai-automation';

delete from public.tracks
where slug <> 'ai-automation';

NOTIFY pgrst, 'reload schema';
