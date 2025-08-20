import type { UserConfig } from "vite"
import { viteSingleFile } from "vite-plugin-singlefile"
import solid from "vite-plugin-solid"

export default { plugins: [ solid(), viteSingleFile() ] } satisfies UserConfig
