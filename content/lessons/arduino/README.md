Arduino lesson namespace.

Current migration mode:
- Existing lesson files remain in `content/lessons/*` for backward compatibility.
- This folder is the language label entrypoint for future language-specific storage.

Recommended future structure:
- `content/lessons/arduino/<section>/<lesson-id>.ts`
