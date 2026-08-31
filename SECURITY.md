# Security

OpenRepoContext reads selected local files in browser memory. The project has no backend and sends no analytics.

The default filters skip common secret files such as `.env`, `.npmrc`, private-key filenames, and service-account credentials. Filters cannot identify every secret. Review the generated context before copying or sharing it.

Please report a security issue through a private GitHub security advisory instead of a public issue.

