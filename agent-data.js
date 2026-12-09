// Local coding-agent benchmark (Nov 2026): a coding agent in VS Code builds the firmware images of an
// embedded Linux SDK (Qualcomm MDM9607, Yocto, kernel 4.14) from a fresh workspace, at most 10 prompts.
// Local models are served on 2x RTX 3090 (48 GB VRAM). Times are in seconds; prompts = 1 + additional prompts.
// Size is total-active parameters for mixture-of-experts models; VRAM a+b means GPU + system RAM.
window.AGENT_DATA = {
  // Build SDK is our own run. The SWE-bench and Terminal-Bench scores are as published by each model's maker (model card,
  // system card or the quantizer's card), each with its own harness; scores.<id>.url is the source.
  benchmarks: [
    {
      id: 'sdk', name: 'Build SDK',
      verdict: 'Result: Qwen3.8-27B wins the SDK build, the only local model to finish it in one prompt with no hints.',
      task: 'Task: Builds a firmware of an embedded Linux SDK (MDM9607, Yocto, kernel 4.14) in at most 10 prompts.',
    },
    {
      id: 'verified', name: 'SWE-bench Verified',
      verdict: 'Result: Inkling 2 Mini scores highest of the local models, 79.2%, ahead of DeepSeek-V4.1-Flash Coder (77.0%) and Muse-Glimmer-30B (76.0%).',
      task: 'Task: SWE-bench Verified, 500 real GitHub issues. Scores as published by each maker, with its own harness.',
    },
    {
      id: 'pro', name: 'SWE-bench Pro',
      verdict: 'Result: versions differ by maker, so scores do not compare directly; on the original or Qwen-refined set, Qwen3.8-27B leads the local models at 61.7%.',
      task: 'Task: SWE-bench Pro, long multi-file fixes in actively maintained repositories. Scores as published by each maker.',
    },
    {
      id: 'tb21', name: 'Terminal-Bench 2.1',
      verdict: 'Result: Qwen3.8-27B scores highest of the local models, 73.0%, just ahead of Inkling 2 Mini (71.6%).',
      task: 'Task: Terminal-Bench 2.1, 89 hard tasks done in a real terminal. Scores as published by each maker, with its own harness.',
    },
  ],
  models: [
    {
      id: 'opus', name: 'Opus 5.5 (baseline)', org: 'Anthropic', size: '-',
      built: true, result: '4,028 / 4,028 tasks', modelTime: 884, toolTime: 3785, hints: 0, prompts: 2,
      compactions: 1, toolCalls: 207, speed: null,
      backend: 'OpenRouter', quant: 'none', context: '-', vram: '-',
      scores: {
        pro: { score: 89.9, harness: 'not stated', note: 'subset not named', source: 'System card', url: 'https://anthropic.com/claude-opus-5-5-system-card' },
      },
    },
    {
      id: 'qwen35', name: 'Qwen3.5-35B-A3B', org: 'Alibaba (Qwen)', size: '36B-A3B',
      built: false, result: '~1,349 / 4,028 tasks', modelTime: 3149, toolTime: 5389, hints: 9, prompts: 10,
      compactions: 7, toolCalls: 1586, speed: 31.6,
      backend: 'vLLM', quant: 'GPTQ-Int4', context: '262k', vram: '43.4 GiB',
      scores: {
        verified: { score: 69.2, harness: 'not stated', note: 'own card', source: 'Model card', url: 'https://huggingface.co/Qwen/Qwen3.5-35B-A3B' },
        pro: { score: 44.6, harness: 'internal', note: 'Qwen-refined set', source: 'Qwen3.6 card', url: 'https://huggingface.co/Qwen/Qwen3.6-35B-A3B' },
      },
    },
    {
      id: 'qwen3coder', name: 'Qwen3-Coder-Next', org: 'Alibaba (Qwen)', size: '80B-A3B',
      built: false, result: '~434 / 4,028 tasks', modelTime: 27120, toolTime: 34200, hints: 9, prompts: 10,
      compactions: 39, toolCalls: 7366, speed: 16.7,
      backend: 'llama.cpp', quant: 'Q4_K_M', context: '200k', vram: '48+13 GiB',
      scores: {
        verified: { score: 70.6, harness: 'SWE-agent', note: 'non-thinking', source: 'Model card', url: 'https://huggingface.co/Qwen/Qwen3-Coder-Next' },
        pro: { score: 44.3, harness: 'SWE-agent', note: 'subset not named', source: 'Model card', url: 'https://huggingface.co/Qwen/Qwen3-Coder-Next' },
      },
    },
    {
      id: 'qwen36', name: 'Qwen3.6-35B-A3B', org: 'Alibaba (Qwen)', size: '36B-A3B',
      built: false, result: '~2,070 / 4,028 tasks', modelTime: 8640, toolTime: 34620, hints: 7, prompts: 8,
      compactions: 30, toolCalls: 3613, speed: 32.7,
      backend: 'vLLM', quant: 'FP8', context: '262k', vram: '46.4 GiB',
      scores: {
        verified: { score: 73.4, harness: 'internal', note: 'bash + file-edit tools', source: 'Model card', url: 'https://huggingface.co/Qwen/Qwen3.6-35B-A3B' },
        pro: { score: 49.5, harness: 'internal', note: 'Qwen-refined set', source: 'Model card', url: 'https://huggingface.co/Qwen/Qwen3.6-35B-A3B' },
      },
    },
    {
      id: 'qwen38', name: 'Qwen3.8-27B', star: true, org: 'Alibaba (Qwen)', size: '28B',
      built: true, result: '4,028 / 4,028 tasks + recovery image', modelTime: 7697, toolTime: 7630, hints: 0, prompts: 1,
      compactions: 3, toolCalls: 536, speed: 22.5,
      backend: 'vLLM', quant: 'FP8', context: '180k', vram: '46.4 GiB',
      scores: {
        pro: { score: 61.7, harness: 'Claude Code', note: 'Qwen-refined set', source: 'Model card', url: 'https://huggingface.co/Qwen/Qwen3.8-27B' },
        tb21: { score: 73.0, harness: 'Terminus', note: 'own card', source: 'Model card', url: 'https://huggingface.co/Qwen/Qwen3.8-27B' },
      },
    },
    {
      id: 'inkling2mini', name: 'Inkling 2 Mini', org: 'Thinking Machines', size: '26B-A3B',
      built: true, result: '4,028 / 4,028 tasks', modelTime: 28380, toolTime: 24120, hints: 6, prompts: 8,
      compactions: 8, toolCalls: 817, speed: 10.8,
      backend: 'llama.cpp', quant: 'IQ4_NL', context: '262k', vram: '~43 GiB',
      scores: {
        verified: { score: 79.2, harness: 'bash only', note: 'own card', source: 'Model card', url: 'https://huggingface.co/thinkingmachines/Inkling-2-Mini' },
        pro: { score: 77.9, harness: 'mini-swe-agent', note: 'Pro v2 (Hard)', source: 'Model card', url: 'https://huggingface.co/thinkingmachines/Inkling-2-Mini' },
        tb21: { score: 71.6, harness: 'pi v0.83.0', note: 'own card', source: 'Model card', url: 'https://huggingface.co/thinkingmachines/Inkling-2-Mini' },
      },
    },
    {
      id: 'glm47flash', name: 'GLM-4.7-Flash', org: 'Z.ai (Zhipu)', size: '31B-A3B',
      built: false, result: '~419 tasks, kernel only', modelTime: 24540, toolTime: 15180, hints: 8, prompts: 10,
      compactions: 14, toolCalls: 3534, speed: 20.0,
      backend: 'llama.cpp', quant: 'UD-Q8_K_XL', context: '202k', vram: '41.9 GiB',
      scores: {
        verified: { score: 59.2, harness: 'not stated', note: 'own card', source: 'Model card', url: 'https://huggingface.co/zai-org/GLM-4.7-Flash' },
      },
    },
    {
      id: 'museglimmer', name: 'Muse-Glimmer-30B', org: 'Meta', size: '30B',
      built: true, result: '4,015 / 4,015 tasks', modelTime: 8820, toolTime: 26580, hints: 4, prompts: 8,
      compactions: 25, toolCalls: 2491, speed: 14.6,
      backend: 'llama.cpp', quant: 'Q4_K_XL', context: '131k', vram: '~22 GiB',
      scores: {
        verified: { score: 76.0, harness: "Meta's own", note: 'avg of 4 runs', source: 'Model card', url: 'https://huggingface.co/meta-models/Muse-Glimmer-30B' },
        pro: { score: 51.2, harness: "Meta's own", note: 'original 731 tasks', source: 'Model card', url: 'https://huggingface.co/meta-models/Muse-Glimmer-30B' },
        tb21: { score: 51.7, harness: 'Terminus 2', note: 'measured by Artificial Analysis', source: 'Model card', url: 'https://huggingface.co/meta-models/Muse-Glimmer-30B' },
      },
    },
    {
      id: 'flint', name: 'Flint', org: 'Recursive', size: '40B-A2.5B',
      built: true, result: '4,028 / 4,028 tasks', modelTime: 22260, toolTime: 9300, hints: 4, prompts: 5,
      compactions: 10, toolCalls: 1274, speed: 44,
      backend: 'llama.cpp', quant: 'UD-Q6_K_XL', context: '262k', vram: '41.1 GiB',
      scores: {
        verified: { score: 74.2, harness: 'mini-swe-agent', note: 'BF16, avg of 5+', source: 'Model card', url: 'https://huggingface.co/RecursiveSI/flint' },
        pro: { score: 89.7, harness: 'mini-swe-agent', note: 'Pro v2', source: 'Model card', url: 'https://huggingface.co/RecursiveSI/flint' },
        tb21: { score: 54.9, harness: 'Terminus 2', note: 'web retrieval counted as fail', source: 'Model card', url: 'https://huggingface.co/RecursiveSI/flint' },
      },
    },
    {
      id: 'northminicode', name: 'North-Mini-Code 1.0', org: 'Cohere Labs', size: '31B MoE',
      built: false, result: 'no build task ran', modelTime: 4800, toolTime: 1020, hints: 7, prompts: 10,
      compactions: 2, toolCalls: 473, speed: 47,
      backend: 'llama.cpp', quant: 'UD-Q8_K_XL', context: '262k', vram: '38.5 GiB',
      scores: {
        verified: { score: 67.6, harness: 'SWE-agent', note: 'avg of 3 seeds', source: 'Model card', url: 'https://huggingface.co/CohereLabs/North-Mini-Code-1.0' },
        pro: { score: 40.2, harness: 'SWE-agent', note: 'subset not named', source: 'Model card', url: 'https://huggingface.co/CohereLabs/North-Mini-Code-1.0' },
      },
    },
    {
      id: 'devstral2', name: 'Devstral Small 2', org: 'Mistral AI', size: '24B',
      built: false, result: '~1,794 / 4,028 tasks', modelTime: 25260, toolTime: 5940, hints: 9, prompts: 10,
      compactions: 11, toolCalls: 3385, speed: 11.8,
      backend: 'llama.cpp', quant: 'UD-Q8_K_XL', context: '172k', vram: '43.3 GiB',
      scores: {
        verified: { score: 68.0, harness: 'not stated', note: 'own card', source: 'Model card', url: 'https://huggingface.co/mistralai/Devstral-Small-2-24B-Instruct-2512' },
      },
    },
    {
      id: 'deepseekv41', name: 'DeepSeek-V4.1-Flash Coder', org: 'DeepSeek, compressed by ISTA-DASLab', size: '763B MoE',
      built: true, result: '4,028 / 4,028 tasks', modelTime: 59160, toolTime: 11880, hints: 1, prompts: 2,
      compactions: 4, toolCalls: 1543, speed: 9.5,
      backend: 'llama.cpp', quant: 'IQ2_XXS', context: '524k', vram: '46+27 GiB',
      scores: {
        verified: { score: 77.0, harness: 'not stated', note: 'this 1-bit build; 81.2 full', source: 'ISTA-DASLab card', url: 'https://huggingface.co/ISTA-DASLab/DeepSeek-V4.1-Flash-1017-GSQ-RCO-Coder-GGUF' },
      },
    },
    {
      id: 'qwen4', name: 'Qwen4-35B-A3B', org: 'Alibaba (Qwen)', size: '35B-A3B',
      built: true, result: '4,028 / 4,028 tasks', modelTime: 5940, toolTime: 7140, hints: 1, prompts: 2,
      compactions: 2, toolCalls: 667, speed: 53.4,
      backend: 'llama.cpp', quant: 'UD-Q8_K_XL', context: '262k', vram: '46+24 GiB',
    },
  ],
};
