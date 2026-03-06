(async () => {
  try {
    const { pipeline } = await import("@huggingface/transformers.js");

    self.onmessage = async function (e) {
      // const url = e.data;
      const url =
        "https://huggingface.co/datasets/Xenova/transformers.js-docs/resolve/main/jfk.wav";
      let output;

      // Create automatic speech recognition pipeline
      const transcriber = await pipeline(
        "automatic-speech-recognition",
        "onnx-community/whisper-tiny.en"
        // { device: "webgpu" }
      );

      output = await transcriber(url);
    };
  } catch (error) {
    output = error.message || "An error occurred during processing.";
    console.error(output);
  }

  self.postMessage(output);
})();
