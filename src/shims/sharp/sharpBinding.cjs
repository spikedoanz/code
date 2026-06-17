throw new Error(
  `sharp native runtime is only packaged for darwin-arm64, darwin-x64, linux-x64, and linux-x64-musl right now; received ${process.platform}-${process.arch}`,
);
