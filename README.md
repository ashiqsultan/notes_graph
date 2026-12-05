[![Private Notes app with Knowledge Graph](demoimg.png)](https://notesgraph.netlify.app/)

# Notes Graph

A Private Local first note taking app like Obsidian that uses an embedded Graph database **[RelateDB](https://relatedb.ai)** and a Decision model [Open-jev](https://huggingface.co/onnx-community/kev-0.6b-ONNX) for classifying node types

[Try the app](https://notesgraph.netlify.app/)

## What it does

Write Notes
On save Decision Model maps entities in notes to Node Types
Saves them to RelateDB running as WASM in your browser
Run any Cypher Query on the RelateDb
Run predefined Cypher queries by clicking Node types or Full Text Search on the graph db.
Create & Update Node Types and descriptions for better classification

## How to setup

- Prerequisite: Node.js and npm or pnpm installed in your system
- Clone the repo
- Run `pnpm install` or `npm install`
- Run `pnpm run dev` or `npm run dev`
- Open `http://localhost:5173` in your browser

On initial load it will download the decision model some 300mb once its downloaded you should see the app with some seeded data for demo which you can remove from the settings dialog.

- **Run Cypher query on your notes**
