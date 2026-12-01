# SayedXStudio-AI
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <meta name="theme-color" content="#090909">
  <meta name="description" content="SayedXStudio AI: create stories, prompts, and vertical videos with Hari.">
  <title>SayedXStudio AI</title>
  <style>
    :root {
      color-scheme: dark;
      --bg: #090909;
      --panel: #131313;
      --gold: #e6bd63;
      --gold-2: #f5d98b;
      --text: #f6f2e9;
      --muted: #aaa49a;
      --border: #34302a;
      --danger: #ff7777;
    }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      background: radial-gradient(ellipse at top, #211b10 0, var(--bg) 42rem);
      color: var(--text);
      font: 16px/1.5 system-ui, -apple-system, "Noto Sans Devanagari", sans-serif;
    }
    .wrap {
      width: min(920px, 100%);
      margin: auto;
      padding: max(12px, env(safe-area-inset-top)) 14px max(32px, env(safe-area-inset-bottom));
    }
    header { padding: 15px 3px 22px; }
    .brand { color: var(--gold); font-weight: 900; letter-spacing: .06em; font-size: 1.45rem; }
    .tagline, .hint, .small, footer { color: var(--muted); }
    .tagline { margin-top: 3px; font-size: .92rem; }
    h2 { font-size: 1.08rem; margin: 0 0 12px; }
    section, .hero {
      background: linear-gradient(145deg, #171717, #101010);
      border: 1px solid var(--border);
      border-radius: 16px;
      padding: 17px;
      margin-bottom: 14px;
      box-shadow: 0 12px 30px #0005;
    }
    .hero { border-color: #75602f; }
    .hero p, .hint { margin: 7px 0 0; font-size: .9rem; }
    label { display: block; color: var(--gold-2); font-weight: 650; margin: 12px 0 6px; }
    input, textarea, select {
      width: 100%; background: #0c0c0c; color: var(--text);
      border: 1px solid #3b3832; border-radius: 10px; padding: 12px;
      font: inherit; outline: none;
    }
    textarea { min-height: 120px; resize: vertical; }
    input:focus, textarea:focus, select:focus, button:focus-visible, a:focus-visible {
      outline: 2px solid var(--gold); outline-offset: 2px;
    }
    button, .upload-label, .download-link {
      min-height: 44px; display: inline-flex; align-items: center; justify-content: center;
      appearance: none; border: 1px solid #92743a; border-radius: 10px;
      padding: 10px 13px; font: inherit; font-weight: 750; cursor: pointer;
      background: linear-gradient(135deg, var(--gold-2), var(--gold));
      color: #17120a; text-decoration: none; text-align: center;
    }
    button.secondary, .upload-label.secondary {
      color: var(--gold-2); background: #211d15; border-color: #51452e;
    }
    button.danger { color: #ffd1d1; background: #301919; border-color: #673434; }
    button:disabled { opacity: .48; cursor: not-allowed; }
    .actions { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 11px; }
    .grid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
    .profile { border-left: 3px solid var(--gold); padding: 10px 12px; background: #201b12; border-radius: 7px; }
    .profile strong { color: var(--gold-2); }
    .small { font-size: .84rem; }
    #clipList { display: grid; gap: 9px; margin-top: 12px; }
    .clip {
      display: grid; grid-template-columns: 72px minmax(0, 1fr) auto; gap: 10px; align-items: center;
      border: 1px solid #35312a; background: #0e0e0e; padding: 8px; border-radius: 10px;
    }
    .clip video { width: 72px; height: 82px; object-fit: cover; background: #000; border-radius: 6px; }
    .clip-name { min-width: 0; overflow-wrap: anywhere; font-size: .88rem; }
    .clip-buttons { display: flex; flex-direction: column; gap: 5px; }
    .clip-buttons button { min-width: 44px; padding: 5px 8px; }
    progress { width: 100%; height: 14px; accent-color: var(--gold); margin-top: 11px; }
    #status { color: var(--gold-2); min-height: 1.5em; margin-top: 7px; font-size: .9rem; }
    footer { font-size: .82rem; padding: 4px; }
    .file-input { display: none; }
    .divider { border: 0; border-top: 1px solid var(--border); margin: 16px 0; }
    @media (max-width: 560px) {
      .grid { grid-template-columns: 1fr; }
      section, .hero { padding: 14px; }
      .actions > button, .actions > .upload-label, .actions > .download-link { flex: 1 1 100%; }
      .clip { grid-template-columns: 58px minmax(0, 1fr) auto; gap: 8px; }
      .clip video { width: 58px; height: 72px; }
    }
  </style>
</head>
<body>
<div class="wrap">
  <header>
    <div class="brand">✦ SAYEDXSTUDIO AI</div>
    <div class="tagline">Apni kahaani, apna video — seedha phone se.</div>
  </header>

  <div class="hero">
    <strong>Android-friendly Video Maker</strong>
    <p>AI generation secure backend ke through hoti hai. API key server par rehti hai, browser mein nahi. Video export device memory mein hota hai—chhote clips se shuru karein.</p>
  </div>

  <section>
    <h2>🐍 Permanent Character Profile</h2>
    <div class="profile">
      <strong>Hari — SayedX ka green snake</strong><br>
      Hara friendly saanp, badi expressive aankhein, golden scarf, funny aur dil ka achha.
      Har scene prompt mein Hari ka yehi look rahega.
    </div>
  </section>

  <section>
    <h2>✍️ Comedy Story Generator</h2>
    <div class="grid">
      <div>
        <label for="topic">Kahaani ka topic</label>
        <input id="topic" maxlength="300" placeholder="Jaise: chai ki dukaan, school, shaadi">
      </div>
      <div>
        <label for="storyStyle">Style</label>
        <select id="storyStyle">
          <option value="family">Family-friendly comedy</option>
          <option value="village">Gaon wali comedy</option>
          <option value="school">School comedy</option>
          <option value="adventure">Funny adventure</option>
        </select>
      </div>
    </div>
    <div class="actions">
      <button id="makeStory">AI se kahaani banao</button>
      <button id="templateStory" class="secondary">Template se banao</button>
    </div>
    <label for="storyOutput">Kahaani (editable)</label>
    <textarea id="storyOutput" placeholder="Yahan aapki story aayegi."></textarea>
  </section>

  <section>
    <h2>🎬 Scene-by-scene Prompts</h2>
    <label for="sceneCount">Scenes</label>
    <select id="sceneCount"><option>3</option><option selected>5</option><option>7</option></select>
    <div class="actions">
      <button id="makeScenes">AI se scene prompts banao</button>
      <button id="templateScenes" class="secondary">Template se banao</button>
    </div>
    <label for="sceneOutput">Scene prompts (editable)</label>
    <textarea id="sceneOutput" placeholder="Story generate karke scene prompts banayein."></textarea>
  </section>

  <section>
    <h2>🗣️ Hindi Dialogue Generator</h2>
    <label for="dialogueSituation">Situation / scene</label>
    <input id="dialogueSituation" maxlength="300" placeholder="Jaise: Hari ne chai mein namak daal diya">
    <div class="actions">
      <button id="makeDialogue">AI se dialogue banao</button>
      <button id="templateDialogue" class="secondary">Template se banao</button>
    </div>
    <label for="dialogueOutput">Dialogue (editable)</label>
    <textarea id="dialogueOutput" placeholder="Yahan dialogue aayega."></textarea>
  </section>

  <section>
    <h2>🎥 AI Video Prompt Generator</h2>
    <p class="hint">Video model ke liye visual, action, camera aur style prompt banayein.</p>
    <div class="actions">
      <button id="makeVideoPrompt">AI se video prompt banao</button>
      <button id="templateVideoPrompt" class="secondary">Template se banao</button>
    </div>
    <label for="videoPromptOutput">Video prompt (editable)</label>
    <textarea id="videoPromptOutput" placeholder="Yahan video prompt aayega."></textarea>
  </section>

  <section>
    <h2>📲 Clips upload aur order set karein</h2>
    <p class="hint">Clips select karein, phir ↑ / ↓ se order badlein. Export 9:16 vertical aur silent hoga.</p>
    <label class="upload-label" for="clipInput">＋ Video clips chunein</label>
    <input id="clipInput" class="file-input" type="file" accept="video/*" multiple>
    <div id="clipList"></div>
    <div class="actions">
      <button id="exportBtn" disabled>1080×1920 MP4 export karein</button>
      <button id="clearBtn" class="secondary">Clips hatao</button>
    </div>
    <progress id="progress" value="0" max="100" hidden aria-label="Export progress"></progress>
    <div id="status" role="status" aria-live="polite"></div>
    <div id="downloadArea" class="actions"></div>
  </section>

  <section>
    <h2>💾 Project save / load</h2>
    <p class="hint">Project file mein topic, settings aur generated/edit kiya hua text save hota hai. Video files include nahi hoti; project load karne ke baad clips dobara select karein.</p>
    <div class="actions">
      <button id="saveLocal" class="secondary">Is browser mein save karein</button>
      <button id="loadLocal" class="secondary">Browser save load karein</button>
      <button id="downloadProject" class="secondary">Project file download</button>
      <label class="upload-label secondary" for="projectInput">Project file load</label>
      <input id="projectInput" class="file-input" type="file" accept=".json,application/json">
    </div>
    <div id="projectStatus" class="small" role="status" aria-live="polite"></div>
    <hr class="divider">
    <h2>📄 Generated content download</h2>
    <p class="hint">Story, scene prompts, dialogue aur video prompt ek text file mein save karein.</p>
    <div class="actions"><button id="downloadText" class="secondary">Content download karein</button></div>
  </section>

  <footer>
    Note: AI generation ke liye server configure hona zaroori hai. Template buttons bina AI ke kaam karte hain. Export ke waqt clips device memory mein process hote hain; bade videos ko chhote clips mein use karna behtar hai.
  </footer>
</div>

<script src="https://unpkg.com/@ffmpeg/ffmpeg@0.11.6/dist/ffmpeg.min.js"></script>
<script>
(() => {
  "use strict";

  const $ = id => document.getElementById(id);
  const HARI = "Friendly green snake Hari, big expressive eyes, golden scarf; same character design in every scene.";
  const beats = [
    "Hari ek naya idea lekar aata hai, lekin uski planning thodi uljhan bhari hoti hai.",
    "Ek chhoti si galti se sab log hairaan ho jaate hain.",
    "Hari apni funny baat se situation sambhalne ki koshish karta hai.",
    "Dost milkar ek unexpected solution nikaalte hain.",
    "Aakhir mein Hari ki shararat sabko hansa deti hai."
  ];
  let clips = [];
  let exporting = false;
  let ffmpegInstance = null;

  function setStatus(message) { $("status").textContent = message; }
  function projectData() {
    return {
      format: "sayedxstudio-project",
      version: 1,
      savedAt: new Date().toISOString(),
      topic: $("topic").value,
      storyStyle: $("storyStyle").value,
      sceneCount: $("sceneCount").value,
      dialogueSituation: $("dialogueSituation").value,
      story: $("storyOutput").value,
      scenes: $("sceneOutput").value,
      dialogue: $("dialogueOutput").value,
      videoPrompt: $("videoPromptOutput").value
    };
  }
  function applyProject(data) {
    if (!data || data.format !== "sayedxstudio-project" || data.version !== 1) {
      throw new Error("Project file ka format supported nahi hai.");
    }
    $("topic").value = typeof data.topic === "string" ? data.topic.slice(0, 300) : "";
    $("storyStyle").value = ["family", "village", "school", "adventure"].includes(data.storyStyle) ? data.storyStyle : "family";
    $("sceneCount").value = ["3", "5", "7"].includes(String(data.sceneCount)) ? String(data.sceneCount) : "5";
    $("dialogueSituation").value = typeof data.dialogueSituation === "string" ? data.dialogueSituation.slice(0, 300) : "";
    $("storyOutput").value = typeof data.story === "string" ? data.story : "";
    $("sceneOutput").value = typeof data.scenes === "string" ? data.scenes : "";
    $("dialogueOutput").value = typeof data.dialogue === "string" ? data.dialogue : "";
    $("videoPromptOutput").value = typeof data.videoPrompt === "string" ? data.videoPrompt : "";
  }

  async function generateWithAI(type) {
    const data = projectData();
    const payload = {
      type,
      topic: data.topic,
      style: data.storyStyle,
      sceneCount: data.sceneCount,
      situation: data.dialogueSituation,
      story: data.story,
      scenes: data.scenes,
      dialogue: data.dialogue
    };
    const buttons = ["makeStory", "makeScenes", "makeDialogue", "makeVideoPrompt"];
    buttons.forEach(id => $(id).disabled = true);
    $("projectStatus").textContent = "AI se content ban raha hai…";
    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(result.error || `Server error (${response.status})`);
      if (typeof result.text !== "string" || !result.text.trim()) throw new Error("AI se khaali response mila.");
      const targets = {
        story: "storyOutput",
        scenes: "sceneOutput",
        dialogue: "dialogueOutput",
        videoPrompt: "videoPromptOutput"
      };
      $(targets[type]).value = result.text.trim();
      $("projectStatus").textContent = "AI content ready — aap ise edit kar sakte hain.";
    } catch (error) {
      $("projectStatus").textContent = `AI generation nahi ho paayi: ${error.message}. Server check karein ya template button use karein.`;
    } finally {
      buttons.forEach(id => $(id).disabled = false);
    }
  }

  function makeTemplateStory() {
    const topic = $("topic").value.trim() || "mohalle ki chai ki dukaan";
    const opening = {
      family: "Ek din Hari apne doston ke saath",
      village: "Gaon ke chauraha par ek subah Hari",
      school: "School ke annual function wale din Hari",
      adventure: "Hari ek mazedaar adventure par nikla"
    }[$("storyStyle").value] || "Ek din Hari";
    $("storyOutput").value = `${opening} ${topic} par pahunch gaya. Hari ne apna golden scarf theek kiya aur bola, “Aaj sab kuch bilkul plan ke mutabik hoga!”\n\n${beats[0]} ${topic} mein usne ek ajeeb sa experiment shuru kiya. ${beats[1]} Hari ne confidence se kaha, “Yeh galti nahi, meri special technique hai!” ${beats[2]} Uske dost hans pade, par sabne milkar kaam poora kiya. ${beats[3]} Aakhir mein ${beats[4]} Hari ne camera ki taraf dekh kar kaha, “Agli baar plan likh ke laaunga!”`;
  }

  function makeTemplateScenes() {
    const base = $("storyOutput").value.trim() || "Hari ek funny adventure par nikalta hai aur doston ke saath ek chhoti problem solve karta hai.";
    const lines = base.split(/(?<=[.!?।])\s+/).filter(Boolean);
    const count = Number($("sceneCount").value);
    $("sceneOutput").value = Array.from({ length: count }, (_, i) => {
      const action = lines[i % Math.max(1, lines.length)] || beats[i % beats.length];
      return `SCENE ${i + 1} — 9:16 vertical video\nVisual: ${HARI} ${action}\nAction: ${beats[i % beats.length]}\nCamera: cinematic medium shot, gentle camera movement, clear subject, colorful family-friendly comedy, no text on screen.`;
    }).join("\n\n");
  }

  function makeTemplateDialogue() {
    const situation = $("dialogueSituation").value.trim() || "Hari ki funny planning";
    $("dialogueOutput").value = `Scene: ${situation}\n\nHari: “Arre, yeh toh maine bilkul socha hi nahi tha!”\nDost: “Hari, tumhara plan tha ya surprise?”\nHari: “Dono! Main khud bhi thoda surprise hoon.”\nDost: “Ab aage kya karoge?”\nHari: “Pehle chai, phir idea. Is baar chai mein cheeni hi daalunga!”`;
  }

  function makeTemplateVideoPrompt() {
    const topic = $("topic").value.trim() || "a funny adventure with friends";
    const story = $("storyOutput").value.trim();
    $("videoPromptOutput").value = `Create a family-friendly 9:16 vertical comedy video about ${topic}.\nCharacter: ${HARI}\nAction: Hari tries to solve a small, amusing problem with his friends. ${story}\nCamera: clear medium shots, gentle movement, expressive reactions, colorful cinematic lighting.\nKeep Hari's appearance consistent. No captions, logos, or text on screen.`;
  }

  $("makeStory").onclick = () => generateWithAI("story");
  $("makeScenes").onclick = () => generateWithAI("scenes");
  $("makeDialogue").onclick = () => generateWithAI("dialogue");
  $("makeVideoPrompt").onclick = () => generateWithAI("videoPrompt");
  $("templateStory").onclick = makeTemplateStory;
  $("templateScenes").onclick = makeTemplateScenes;
  $("templateDialogue").onclick = makeTemplateDialogue;
  $("templateVideoPrompt").onclick = makeTemplateVideoPrompt;

  function downloadBlob(blob, filename) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 30000);
  }

  $("downloadText").onclick = () => {
    const data = projectData();
    const content = [
      "SayedXStudio AI — Generated Content", "",
      "STORY", data.story || "(not generated)", "",
      "SCENE PROMPTS", data.scenes || "(not generated)", "",
      "HINDI DIALOGUE", data.dialogue || "(not generated)", "",
      "VIDEO PROMPT", data.videoPrompt || "(not generated)"
    ].join("\n");
    downloadBlob(new Blob([content], { type: "text/plain;charset=utf-8" }), "sayedxstudio-content.txt");
  };

  $("saveLocal").onclick = () => {
    try {
      localStorage.setItem("sayedxstudio-project-v1", JSON.stringify(projectData()));
      $("projectStatus").textContent = "Project is browser mein save ho gaya.";
    } catch {
      $("projectStatus").textContent = "Browser storage available nahi hai. Project file download karke save karein.";
    }
  };
  $("loadLocal").onclick = () => {
    try {
      const raw = localStorage.getItem("sayedxstudio-project-v1");
      if (!raw) throw new Error("Browser mein saved project nahi mila.");
      applyProject(JSON.parse(raw));
      $("projectStatus").textContent = "Browser project load ho gaya.";
    } catch (error) {
      $("projectStatus").textContent = `Load nahi ho paaya: ${error.message}`;
    }
  };
  $("downloadProject").onclick = () => {
    downloadBlob(new Blob([JSON.stringify(projectData(), null, 2)], { type: "application/json" }), "sayedxstudio-project.json");
    $("projectStatus").textContent = "Project file download shuru ho gaya.";
  };
  $("projectInput").addEventListener("change", async event => {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    try {
      if (file.size > 2 * 1024 * 1024) throw new Error("Project file 2 MB se chhoti honi chahiye.");
      applyProject(JSON.parse(await file.text()));
      $("projectStatus").textContent = "Project file load ho gayi. Video clips dobara select karein.";
    } catch (error) {
      $("projectStatus").textContent = `Project load nahi hui: ${error.message}`;
    }
  });

  $("clipInput").addEventListener("change", event => {
    const chosen = Array.from(event.target.files || []);
    for (const file of chosen) {
      if (file.type.startsWith("video/")) {
        clips.push({ file, id: crypto.randomUUID?.() || `${Date.now()}-${Math.random()}` });
      }
    }
    event.target.value = "";
    renderClips();
  });

  function renderClips() {
    const list = $("clipList");
    for (const child of list.querySelectorAll("video")) {
      if (child.dataset.objectUrl) URL.revokeObjectURL(child.dataset.objectUrl);
    }
    list.replaceChildren();
    clips.forEach((clip, index) => {
      const row = document.createElement("div");
      row.className = "clip";
      const video = document.createElement("video");
      video.muted = true; video.playsInline = true; video.preload = "metadata";
      video.dataset.objectUrl = URL.createObjectURL(clip.file);
