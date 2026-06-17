const { materializeEmbeddedAssetGroup } = require('../nativeAssetRuntime.ts');

function isMuslHost() {
  const report = process.report?.getReport?.();
  const glibcVersionRuntime = report?.header?.glibcVersionRuntime;
  return process.platform === 'linux' && !glibcVersionRuntime;
}

function getRuntimeSlug() {
  if (process.platform === 'darwin') {
    return `darwin-${process.arch}`;
  }
  if (process.platform === 'linux' && process.arch === 'x64') {
    return isMuslHost() ? 'linux-x64-musl' : 'linux-x64';
  }
  return `${process.platform}-${process.arch}`;
}

let cachedBinding;

function loadSharpBinding(runtimeAssets) {
  if (cachedBinding !== undefined) {
    return cachedBinding;
  }

  const runtimeSlug = getRuntimeSlug();
  if (!runtimeAssets || runtimeAssets.slug !== runtimeSlug) {
    throw new Error(
      `sharp native runtime asset mismatch: packaged ${runtimeAssets?.slug ?? 'unknown'}, running ${runtimeSlug}`,
    );
  }

  const materialized = materializeEmbeddedAssetGroup(
    `sharp-${runtimeAssets.slug}`,
    [
      {
        embeddedPath: runtimeAssets.addonPath,
        relativePath: runtimeAssets.addonRelativePath,
      },
      {
        embeddedPath: runtimeAssets.libvipsPath,
        relativePath: runtimeAssets.libvipsRelativePath,
      },
    ],
  );

  cachedBinding = require(materialized.paths[runtimeAssets.addonRelativePath]);
  return cachedBinding;
}

module.exports = { loadSharpBinding };
