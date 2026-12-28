/**
 * The one per-file size limit, for every upload check and every sentence that
 * mentions it. Change MAX_FILE_MB here and the whole site follows.
 */
export const MAX_FILE_MB = 50;
export const MAX_FILE_SIZE = MAX_FILE_MB * 1024 * 1024;
/** For display, e.g. "50 MB". */
export const MAX_FILE_LABEL = `${MAX_FILE_MB} MB`;
export const FILE_TOO_LARGE_MESSAGE = `File too large. Max ${MAX_FILE_LABEL}.`;
