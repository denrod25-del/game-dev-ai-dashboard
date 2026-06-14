// Lumina GameDev AI Hub 2026 - Main JS Code

// ==========================================
// STATE MANAGEMENT & DATA
// ==========================================

const state = {
  currentTab: 'benchmarks',
  currentChallenge: 'physics',
  currentCodeModel: 'blender',
  simulationSpeed: 1,
  filters: {
    search: '',
    stage: 'all',
    integration: 'all',
    audience: 'all',
    price: 'all'
  },
  sortBy: {
    field: 'name',
    order: 'asc' // 'asc' or 'desc'
  }
};

// Benchmark Data
const benchmarkData = {
  physics: {
    title: "Character Physics",
    desc: "Handling precise platformer or character movement physics requires sub-stepping, collision sweeps, and separated X/Y intersection resolutions. Each engine approaches this differently, introducing unique API quirks.",
    specs: ["Target: 60 FPS", "AABB / Sphere Sweep colliders", "Velocity damping & sub-stepping"],
    metrics: [
      {
        model: "Blender 3D (Python)",
        iterations: 3,
        length: 145,
        latency: "1.42 ms",
        errors: "Operator context mismatch / UI-thread block",
        errorCount: 1,
        status: "Warning",
        badgeClass: "blender"
      },
      {
        model: "Unreal Engine (C++)",
        iterations: 6,
        length: 480,
        latency: "0.08 ms",
        errors: "Live Coding sync delays / Null pointer crashes",
        errorCount: 2,
        status: "Warning",
        badgeClass: "unreal"
      },
      {
        model: "Unity (C#)",
        iterations: 2,
        length: 220,
        latency: "0.24 ms",
        errors: "GC allocations / FixedUpdate sync jitter",
        errorCount: 1,
        status: "Passed",
        badgeClass: "unity"
      }
    ],
    errorsList: {
      blender: [
        { type: "bug", text: "Main Thread Blocking: Running standard Python game loops blocks the Blender UI thread, freezing the interface unless run on background threads." },
        { type: "bug", text: "Context Dependency: bpy.ops operators fail if called outside specific viewport contexts (e.g., calling edit-mode changes inside a frame-change handler)." },
        { type: "clean", text: "Compact syntax using native Mathutils matrices." }
      ],
      unreal: [
        { type: "bug", text: "Null Pointer Exception: Accessing components (GetOwner()->FindComponentByClass()) in BeginPlay before initialization causes a fatal Editor crash." },
        { type: "bug", text: "C++ Compilation Overhead: Modifying movement parameters requires Live Coding reloads which periodically disconnect debugger sessions." },
        { type: "clean", text: "Native performance with zero-copy reference structures." }
      ],
      unity: [
        { type: "bug", text: "FixedUpdate Jitter: Applying velocity dampening in Update() instead of FixedUpdate() creates visual jitter on high refresh rate monitors." },
        { type: "bug", text: "Physics Tunneling: Character skips collision checks at velocities > 10m/s if RigidBody Collision Detection is set to Discrete instead of Continuous." },
        { type: "clean", text: "Clean MonoBehaviour event cycle with instant C# compile loops." }
      ]
    }
  },
  dungeon: {
    title: "Procedural Dungeon Generation",
    desc: "Generating layouts procedurally uses tree partitioning (BSP) or grid automations. The scripting performance impacts initial scene load times, especially for complex level layouts.",
    specs: ["BSP Splitting Depth: 4", "Instanced Static Mesh scaling", "Room Connectivity verification"],
    metrics: [
      {
        model: "Blender 3D (Python)",
        iterations: 4,
        length: 198,
        latency: "18.50 ms",
        errors: "Stale StructRNA pointers / Mesh instantiation lag",
        errorCount: 2,
        status: "Warning",
        badgeClass: "blender"
      },
      {
        model: "Unreal Engine (C++)",
        iterations: 5,
        length: 520,
        latency: "0.15 ms",
        errors: "Garbage collection of un-registered actor subobjects",
        errorCount: 1,
        status: "Warning",
        badgeClass: "unreal"
      },
      {
        model: "Unity (C#)",
        iterations: 2,
        length: 310,
        latency: "1.85 ms",
        errors: "Prefab instantiation overhead / GC memory spikes",
        errorCount: 1,
        status: "Passed",
        badgeClass: "unity"
      }
    ],
    errorsList: {
      blender: [
        { type: "bug", text: "Stale StructRNA References: Re-evaluating procedural geometry after mesh edits throws ReferenceError: StructRNA has been removed when old instances are GC'd by Blender." },
        { type: "bug", text: "Instantiation Overhead: Spawning individual block objects using bpy.data.objects.new takes several milliseconds per item, making procedural generation extremely slow." },
        { type: "clean", text: "Simple vertex mapping array conversions using standard Python lists." }
      ],
      unreal: [
        { type: "bug", text: "Memory Leak: Creating modular static meshes at runtime without registering them as subobjects (SetupAttachment()) leaves them unmanaged, leaking RAM during dungeon rebuilds." },
        { type: "clean", text: "Instanced Static Meshes (UInstancedStaticMeshComponent) render thousands of walls in a single draw call with zero FPS overhead." },
        { type: "clean", text: "Fast memory allocation utilizing custom TArray heap memory." }
      ],
      unity: [
        { type: "bug", text: "Instantiation Stutter: Calling GameObject.Instantiate() repeatedly for thousands of dungeon tiles causes GC overhead and frame drops. Requires Object Pooling." },
        { type: "bug", text: "Execution Order Glitch: Spawning tile scripts that register with a GameManager in their Awake() before the GameManager itself initializes causes NullReferenceExceptions." },
        { type: "clean", text: "Simple Inspector assignment for tile prefabs simplifies asset loading pipelines." }
      ]
    }
  },
  pathfinding: {
    title: "Enemy Pathfinding (A*)",
    desc: "Pathfinding requires graph traversals and heuristic checks. Real-time path queries for multiple actors can cause serious processor spikes if not throttled.",
    specs: ["10x10 Grid Graph", "Heuristic Node Scoring", "Query Throttling & Caching"],
    metrics: [
      {
        model: "Blender 3D (Python)",
        iterations: 2,
        length: 160,
        latency: "4.85 ms",
        errors: "Thread blocking during long path queries",
        errorCount: 1,
        status: "Warning",
        badgeClass: "blender"
      },
      {
        model: "Unreal Engine (C++)",
        iterations: 4,
        length: 390,
        latency: "0.04 ms",
        errors: "Header circular dependency compilation failure",
        errorCount: 1,
        status: "Passed",
        badgeClass: "unreal"
      },
      {
        model: "Unity (C#)",
        iterations: 2,
        length: 280,
        latency: "0.18 ms",
        errors: "GC allocations from node list operations",
        errorCount: 1,
        status: "Passed",
        badgeClass: "unity"
      }
    ],
    errorsList: {
      blender: [
        { type: "bug", text: "Thread Locking: Long path queries on complex scenes stall Blender's viewport renderer because Python lacks true multithreading due to the GIL." },
        { type: "clean", text: "Python's heapq library makes node priority sorting extremely simple to write." }
      ],
      unreal: [
        { type: "bug", text: "Header Inclusions: Referencing custom navigation classes inside AI controllers without forward declarations triggers circular dependency compilation errors." },
        { type: "clean", text: "Incredibly fast A* processing speeds using native pointers and TQueue/TMap equivalents." }
      ],
      unity: [
        { type: "bug", text: "GC Spikes: Creating new instances of lists or node classes (new List<Node>()) inside the path loop triggers heavy Garbage Collector pressure, leading to micro-stutters." },
        { type: "clean", text: "Seamless integration with Unity's native NavMesh system when custom pathfinders are not required." }
      ]
    }
  }
};

// Top AI Game Dev Tools Database (2026)
const aiToolsData = [
  {
    id: "rosebud",
    name: "Rosebud AI",
    stage: "Coding (Logic)",
    price: "Freemium",
    priceText: "Free tier / Pro at $25/mo",
    integration: "Unity, Godot, Web API",
    audience: "Solo Indie",
    quality: 4.5,
    desc: "Rosebud AI combines a powerful natural language editor with interactive game engines to output visual web titles instantly. Users can edit script nodes, ask for code modifications, and export templates directly to Unity, Godot, or HTML5 canvases.",
    audienceAnalysis: "Excellent option for solo creators wanting rapid prototypes without extensive setup. Its asset pipeline is deeply integrated with the coding interface, allowing seamless game loops to build without typing standard boilerplate. For enterprise studios, it acts as a quick mockup tool but is too self-contained for custom AAA build pipelines.",
    snippet: `// Rosebud AI Web Component Integration Example
import { RosebudEngine } from 'rosebud-core-sdk';

const game = new RosebudEngine({
  containerId: 'game-viewport',
  assetPack: 'retro-dungeon-2d',
  prompt: 'A 2D platformer with double jump and collecting coins'
});

game.onInitComplete(() => {
  console.log("Game compiled and running via Rosebud SDK!");
});`
  },
  {
    id: "inworld",
    name: "Inworld AI",
    stage: "NPC Design",
    price: "Usage-based",
    priceText: "Usage-based / API tokens",
    integration: "Unity, Unreal Engine, Godot, Pygame, Blender",
    audience: "Both",
    quality: 4.8,
    desc: "Inworld AI provides runtime NPC character brains. Developers configure personalities, knowledge bases, voices, and emotional bounds via their cloud editor, then stream dynamic conversations and reactions directly to game instances.",
    audienceAnalysis: "For enterprise studios, Inworld AI is the standard for next-gen interactive NPCs, offering robust SDKs and highly optimized websocket runtimes. For solo indies, it enables RPG scale story-writing with zero voice actor costs. Price scaling is usage-based, which can become costly with massive concurrent player bases.",
    snippet: `import pygame
from inworld_sdk import InworldClient, CharacterConfig

# Initialize Inworld client
client = InworldClient(api_key="YOUR_API_KEY")
npc = client.load_character("character-id-merlin")

# Handle dynamic dialogue in game loop
def on_user_talk(user_text):
    response = npc.send_message(user_text)
    # response contains text emotion values and audio stream url
    render_npc_dialogue(response.text, response.emotion)`
  },
  {
    id: "meshy",
    name: "Meshy AI",
    stage: "Asset Generation (3D/2D)",
    price: "Paid",
    priceText: "$16 to $90/mo subscription",
    integration: "Unity, Unreal Engine, Blender, Godot (FBX/OBJ)",
    audience: "Solo Indie",
    quality: 4.2,
    desc: "Meshy specializes in rapid Text-to-3D and Image-to-3D generations. In under 60 seconds, it outputs fully textured, quad-remeshed 3D assets (FBX/OBJ formats) complete with auto-generated normal and roughness PBR map structures.",
    audienceAnalysis: "Meshy is a massive time-saver for solo developers who lack 3D modeling skills, generating props, environment items, and basic monsters in minutes. AAA enterprise studios utilize it for quick graybox asset drafts, but they typically discard the final meshes in favor of custom high-poly model pipelines.",
    snippet: `// Meshy API Text-to-3D Task Request
const response = await fetch('https://api.meshy.ai/v1/3d-outputs', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer YOUR_API_TOKEN',
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    prompt: "fantasy wooden chest, high detail, hand-painted texture style",
    art_style: "stylized",
    quality: "high"
  })
});
const task = await response.json();
console.log("Model generation started: ", task.id);`
  },
  {
    id: "leonardo",
    name: "Leonardo AI",
    stage: "Asset Generation (3D/2D)",
    price: "Freemium",
    priceText: "Freemium / Premium starts at $10/mo",
    integration: "Web API, Unity, Unreal Engine, Blender",
    audience: "Both",
    quality: 4.7,
    desc: "Leonardo AI is a leading 2D concept art and sprite sheet generator. Using custom trained models, it builds assets with pixel-perfect styles (fantasy, sci-fi, isometric) and includes AI canvas tools for editing tilesets or adding texture maps.",
    audienceAnalysis: "A must-have for both indie developers and enterprise concept teams. Its ability to create consistent styles using local LoRA training is unmatched. Solo devs use it to generate sprite sheets, background assets, and UI components directly. Enterprise teams use it to align visual guidelines.",
    snippet: `// Leonardo API Sprite Generation Trigger
const response = await fetch('https://cloud.leonardo.ai/api/rest/v1/generations', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer API_KEY',
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    prompt: "8-bit knight animation sprite sheet walking side view, green armor",
    modelId: "Leonardo_Diffusion_XL_v1",
    num_images: 1,
    width: 512,
    height: 512
  })
});`
  },
  {
    id: "copilot",
    name: "GitHub Copilot / Cursor",
    stage: "Coding (Logic)",
    price: "Paid",
    priceText: "$20/mo subscription",
    integration: "Unity, Unreal Engine, Godot, Blender, Pygame",
    audience: "Both",
    quality: 4.9,
    desc: "Cursor and GitHub Copilot are AI-assisted programming environments. They read entire codebase contexts, write complex game algorithms (e.g. shaders, pathfinders, save structures), and automatically locate compiler runtime bugs.",
    audienceAnalysis: "The highest ROI tool for all tiers of game developers. It speeds up standard script writing by 2-3x, generates math algorithms instantly, and handles boilerplate code. Highly suited for solo developers, as it acts as an experienced pair programmer, and widely deployed across AAA studios.",
    snippet: `# Cursor system instruction for writing custom shaders
# "Write a Godot 4.0 canvas item shader that creates a flowing water ripple effect..."
shader_type canvas_item;

uniform float speed = 2.0;
uniform float frequency = 10.0;
uniform float amplitude = 0.02;

void fragment() {
    vec2 uv = UV;
    uv.y += sin(uv.x * frequency + TIME * speed) * amplitude;
    COLOR = texture(TEXTURE, uv);
}`
  },
  {
    id: "convai",
    name: "Convai",
    stage: "NPC Design",
    price: "Usage-based",
    priceText: "Usage-based with free starter API credits",
    integration: "Unity, Unreal Engine, Godot, WebGL",
    audience: "Enterprise Studio",
    quality: 4.7,
    desc: "Convai offers conversational AI for virtual worlds. Unlike standard chatbot APIs, Convai is built specifically for games, offering action-mapping features where NPCs translate speech into actual in-game actions.",
    audienceAnalysis: "A powerful choice for enterprise and multiplayer titles where NPCs need to perform physical tasks based on chat commands (e.g., 'NPC, pick up the sword and guard the door'). The latency is minimal, but implementation requires setting up action state machines in Unity or Unreal.",
    snippet: `// Convai Speech API Action Listener
import { ConvaiClient } from 'convai-sdk';

const client = new ConvaiClient({
  apiKey: "API_KEY",
  characterId: "char-id"
});

client.onResponse((response) => {
  if (response.action) {
    // Interpret voice command as actual Unity actor action
    const command = response.action.name; // e.g. "PICK_UP"
    const target = response.action.target; // e.g. "sword"
    executeGameActorCommand(command, target);
  }
});`
  },
  {
    id: "luma",
    name: "Luma Genie",
    stage: "Asset Generation (3D/2D)",
    price: "Freemium",
    priceText: "Freemium / API credits",
    integration: "Unity, Unreal Engine, Blender, Web API",
    audience: "Solo Indie",
    quality: 4.4,
    desc: "Luma Genie runs neural volume rendering and SDF networks to turn descriptive text prompts into detailed, organic 3D meshes with clean UV layouts and quad topologies suitable for game integration.",
    audienceAnalysis: "Excellent tool for organic modeling (creatures, weapons, foliage). It fits solo developers who need rapid assets for prototyping or stylistic cartoon assets. While the quality is strong, AAA productions still require manual cleanup for hard-surface mechanical models.",
    snippet: `// Querying Luma Genie for 3D model status
const checkTask = async (taskId) => {
  const res = await fetch(\`https://api.lumalabs.ai/genie/v1/tasks/\${taskId}\`, {
    headers: { 'Authorization': 'Bearer LUMA_TOKEN' }
  });
  const data = await res.json();
  if (data.status === 'completed') {
    const gltfUrl = data.files.gltf;
    load3DModelToWorld(gltfUrl);
  }
};`
  },
  {
    id: "runway",
    name: "Runway Gen-3",
    stage: "Asset Generation (3D/2D)",
    price: "Paid",
    priceText: "$15/mo / Enterprise plans",
    integration: "Web API, Unity, Unreal Engine, Blender",
    audience: "Both",
    quality: 4.6,
    desc: "Runway Gen-3 generates hyper-realistic visual textures, short video loops, and dynamic motion concepts. Useful for crafting parallax 2D backgrounds, cinematic game trailers, or texturing environments via projection mapping.",
    audienceAnalysis: "Perfect for art leads mapping visual directions for games, as it translates prompt moods into high-fidelity references. Indie developers can use it to build dynamic visual novels or cutscenes at a fraction of standard animation studio budgets.",
    snippet: `// Trigger Gen-3 Video Generation for background loop
const response = await fetch('https://api.runwayml.com/v1/gen3/generate', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer RUNWAY_KEY',
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    prompt: "isometric retro pixel-art active volcano background, lava flowing, 2d parallax",
    duration: 4,
    ratio: "16:9"
  })
});`
  },
  {
    id: "elevenlabs",
    name: "ElevenLabs Voice AI",
    stage: "NPC Design",
    price: "Usage-based",
    priceText: "Freemium / Usage plans starting at $5/mo",
    integration: "Unity, Unreal Engine, Godot, Pygame, Blender",
    audience: "Both",
    quality: 4.8,
    desc: "ElevenLabs provides natural AI text-to-speech voice generators and voice cloning tools. It enables developers to synthesize thousands of lines of dialog for RPG character dialogue, localized in multiple languages, with emotion adjustments.",
    audienceAnalysis: "A game-changer for solo and indie developers. It removes the largest hurdle of narrative-heavy games (voice acting budgets). For AAA, it is widely utilized for placeholder voices during prototyping, with some studios using licensed cloned actor voices for dynamic DLC.",
    snippet: `import requests

# Synthesis audio snippet via ElevenLabs API
url = "https://api.elevenlabs.io/v1/text-to-speech/21m00Tcm4TlvDq8ikWAM"
headers = {
    "xi-api-key": "YOUR_API_KEY",
    "Content-Type": "application/json"
}
data = {
    "text": "Welcome adventurer! The dungeon before you holds key to the crown.",
    "model_id": "eleven_monolingual_v1",
    "voice_settings": {
        "stability": 0.5,
        "similarity_boost": 0.75
    }
}
response = requests.post(url, json=data, headers=headers)
with open("merlin_voice.mp3", "wb") as f:
    f.write(response.content)`
  },
  {
    id: "unitymuse",
    name: "Unity Muse",
    stage: "Coding (Logic)",
    price: "Paid",
    priceText: "$30/mo flat subscription",
    integration: "Unity Engine Editor",
    audience: "Solo Indie",
    quality: 4.4,
    desc: "Unity Muse is Unity's official built-in AI. It offers integrated assistant chat to write scripts, solve editor errors, search official documentation, and generate simple 2D textures and animations directly in the Unity Asset panel.",
    audienceAnalysis: "Best suited for Unity-specific solo developers who are learning the engine or want immediate editor help without switching windows. However, its pure coding capability is slightly behind Cursor or Copilot, and it is locked entirely to the Unity ecosystem.",
    snippet: `// Unity Muse Generated C# Event Broker Example
using UnityEngine;
using System;

public class GameEventManager : MonoBehaviour
{
    public static event Action OnPlayerDeath;

    public static void TriggerPlayerDeath()
    {
        OnPlayerDeath?.Invoke();
        Debug.Log("Muse: Triggered PlayerDeath Event");
    }
}`
  },
  {
    id: "godotcopilot",
    name: "Godot Copilot",
    stage: "Coding (Logic)",
    price: "Free",
    priceText: "Free / Open Source plugin",
    integration: "Godot Editor Integration",
    audience: "Solo Indie",
    quality: 4.1,
    desc: "Godot Copilot is a community-driven, open-source addon for the Godot editor. It connects GDScript code completions directly to OpenAI or local models running on user GPUs, helping write GDScript 4 logic quickly.",
    audienceAnalysis: "An essential free tool for indie developers dedicated to Godot. It provides useful GDScript context completion without monthly fees. It has a higher setup curve (requires API keys or local LLM servers) and is less polished than professional IDE tools, but is free of licensing constraints.",
    snippet: `# Godot Copilot: Trigger path following script
extends CharacterBody2D

const SPEED = 200.0
@export var path_to_player: Array[Vector2] = []

func _physics_process(delta):
	if path_to_player.size() > 0:
		var target = path_to_player[0]
		velocity = position.direction_to(target) * SPEED
		move_and_slide()
		if position.distance_to(target) < 10.0:
			path_to_player.remove_at(0)`
  }
];

// // Actual Engine scripts for viewer
const pythonCodes = {
  physics: {
    blender: `# ==========================================================
# BLENDER 3D - PYTHON PLATFORMER PHYSICS INTERACTION
# ==========================================================
# Uses bpy and mathutils to script a manual frame_change handler.
# Handles simple AABB bounding boxes and raycast ground checks.
# ==========================================================
import bpy
import mathutils

class BlenderPhysicsController:
    def __init__(self, obj_name):
        self.obj = bpy.data.objects.get(obj_name)
        self.velocity = mathutils.Vector((0.0, 0.0, 0.0))
        self.gravity = -9.81 * 2.0
        self.speed = 12.0
        self.is_grounded = False
        
    def check_collisions(self, scene):
        # Raycast downwards using Blender's BVH / Raycast API
        if not self.obj:
            return
        
        origin = self.obj.location
        direction = mathutils.Vector((0.0, 0.0, -1.0))
        
        # Cast ray 1 unit downwards (half-height of player box)
        hit, loc, normal, index, ob, matrix = scene.ray_cast(
            depsgraph=bpy.context.evaluated_depsgraph_get(),
            origin=origin,
            direction=direction,
            distance=1.0
        )
        
        # BUG: context polling issues. If context is not in object mode,
        # scene.ray_cast may return stale or incorrect data.
        if hit and ob != self.obj:
            self.obj.location.z = loc.z + 1.0
            self.velocity.z = 0.0
            self.is_grounded = True
        else:
            self.is_grounded = False

    def update(self, scene):
        # Apply Gravity
        if not self.is_grounded:
            self.velocity.z += self.gravity * 0.016
            
        # Update Location
        # BUG: Directly editing scene location on frame changes causes
        # main-thread overhead and blocks Blender's UI paint cycles.
        self.obj.location += self.velocity * 0.016
        self.check_collisions(scene)

# Register frame change handler
def frame_handler(scene):
    controller = BlenderPhysicsController("Player_RigidBody")
    controller.update(scene)

# bpy.app.handlers.frame_change_pre.append(frame_handler)
`,
    unreal: `// ==========================================================
// UNREAL ENGINE - C++ CHARACTER MOVEMENT TICK IMPLEMENTATION
// ==========================================================
// Custom AActor component overriding TickComponent to handle
// movement sweeps, slides, and pointer-safety validations.
// ==========================================================

#pragma once

#include "CoreMinimal.h"
#include "Components/ActorComponent.h"
#include "CustomMovementComponent.generated.h"

UCLASS(ClassGroup=(Custom), meta=(BlueprintSpawnableComponent))
class UCustomMovementComponent : public UActorComponent
{
    GENERATED_BODY()

public:
    UCustomMovementComponent();

protected:
    virtual void BeginPlay() override;

public:
    virtual void TickComponent(float DeltaTime, ELevelTick TickType, FActorComponentTickFunction* ThisTickFunction) override;

    UPROPERTY(EditAnywhere, Category = "Movement")
    float Speed = 600.f;

    UPROPERTY(EditAnywhere, Category = "Movement")
    float Gravity = -1200.f;

private:
    FVector Velocity;
    bool bIsGrounded;
};

// --- CustomMovementComponent.cpp ---
#include "CustomMovementComponent.h"
#include "GameFramework/Actor.h"

UCustomMovementComponent::UCustomMovementComponent()
{
    PrimaryComponentTick.bCanEverTick = true;
    Velocity = FVector::ZeroVector;
}

void UCustomMovementComponent::BeginPlay()
{
    Super::BeginPlay();
    // BUG: Accessing component owners without nullptr guard causes crash.
    // If owner or root component is uninitialized, throws EXCEPTION_ACCESS_VIOLATION
    AActor* Owner = GetOwner();
    if (Owner->GetRootComponent() == nullptr) 
    {
        UE_LOG(LogTemp, Fatal, TEXT("Missing Root Component on Custom Actor!"));
    }
}

void UCustomMovementComponent::TickComponent(float DeltaTime, ELevelTick TickType, FActorComponentTickFunction* ThisTickFunction)
{
    Super::TickComponent(DeltaTime, TickType, ThisTickFunction);
    
    AActor* Owner = GetOwner();
    if (!Owner) return;

    // Apply gravity
    if (!bIsGrounded)
    {
        Velocity.Z += Gravity * DeltaTime;
    }

    FVector Delta = Velocity * DeltaTime;
    FHitResult Hit;
    
    // Sweep collision check (prevents tunneling through walls)
    Owner->AddActorLocalOffset(Delta, true, &Hit);
    
    if (Hit.IsValidBlockingHit())
    {
        // Resolve collision (slide along surface)
        Velocity = FVector::VectorPlaneProject(Velocity, Hit.Normal);
        if (Hit.Normal.Z > 0.7f) // Walkable floor angle
        {
            bIsGrounded = true;
        }
    }
    else
    {
        bIsGrounded = false;
    }
}
`,
    unity: `// ==========================================================
// UNITY ENGINE - C# CHARACTER PHYSICS MOVEMENT
// ==========================================================
// MonoBehaviour script handling input, gravity, damping, and
// continuous collision checks via CharacterController API.
// ==========================================================
using UnityEngine;

[RequireComponent(typeof(CharacterController))]
public class CharacterPhysics : MonoBehaviour
{
    private CharacterController controller;
    private Vector3 playerVelocity;
    
    public float playerSpeed = 8.0f;
    public float gravityValue = -9.81f;
    public float jumpHeight = 2.0f;
    public float dragCoeff = 3.5f;

    void Awake()
    {
        // BUG: Fetching references in Awake vs Start can cause initialization
        // ordering issues if other scripts access this controller immediately.
        controller = GetComponent<CharacterController>();
    }

    void Update()
    {
        // Check ground status
        bool groundedPlayer = controller.isGrounded;
        if (groundedPlayer && playerVelocity.y < 0)
        {
            playerVelocity.y = -0.5f; // Soft ground force to stick to slope
        }

        // Horizontal Inputs
        float moveX = Input.GetAxis("Horizontal");
        Vector3 move = new Vector3(moveX, 0, 0);
        
        // BUG: Frame-rate dependency. If we multiply horizontal velocity by
        // Time.deltaTime here instead of during controller.Move, the player's
        // horizontal speed will stall on high frame-rate monitors (144Hz+).
        Vector3 moveVelocity = move * playerSpeed;

        // Apply input movement
        controller.Move(moveVelocity * Time.deltaTime);

        // Jump physics
        if (Input.GetButtonDown("Jump") && groundedPlayer)
        {
            playerVelocity.y += Mathf.Sqrt(jumpHeight * -2.0f * gravityValue);
        }

        // Apply gravity & drag over time
        playerVelocity.y += gravityValue * Time.deltaTime;
        playerVelocity.x = Mathf.Lerp(playerVelocity.x, 0, dragCoeff * Time.deltaTime);

        // Final move step
        // BUG: Continuous Collision Detection. High vertical gravity velocity
        // can push the CharacterController bounding capsule past thin colliders
        // unless physics step is split or Continuous queries are forced.
        controller.Move(playerVelocity * Time.deltaTime);
    }
}
`
  },
  dungeon: {
    blender: `# ==========================================================
# BLENDER 3D - PROCEDURAL DUNGEON GRID GENERATOR
# ==========================================================
# Generates cubes, translates mesh transforms, and links textures
# dynamically. Can trigger reference errors if objects are cleaned.
# ==========================================================
import bpy
import random

class BlenderDungeonBuilder:
    def __init__(self, size_x=10, size_y=10):
        self.size_x = size_x
        self.size_y = size_y
        
    def clear_old_objects(self):
        # BUG: Stale Reference Error. Deleting objects in Blender doesn't
        # automatically clear active Python references. Subsequent operations
        # accessing cached object bindings will throw StructRNA ReferenceError.
        if "Dungeon_Collection" in bpy.data.collections:
            collection = bpy.data.collections["Dungeon_Collection"]
            for obj in collection.objects:
                bpy.data.objects.remove(obj, do_unlink=True)

    def build(self):
        self.clear_old_objects()
        
        # Create Collection
        col = bpy.data.collections.get("Dungeon_Collection") or bpy.data.collections.new("Dungeon_Collection")
        if col.name not in bpy.context.scene.collection.children:
            bpy.context.scene.collection.children.link(col)
            
        # Spawn dungeon blocks
        for x in range(self.size_x):
            for y in range(self.size_y):
                if random.random() > 0.4: # Spawns a wall tile
                    # BUG: Spawning geometry via operator (ops.mesh) forces a
                    # full scene graph redraw per block, rendering extremely slow.
                    bpy.ops.mesh.primitive_cube_add(
                        size=2, 
                        location=(x * 2.0, y * 2.0, 0.0)
                    )
                    cube = bpy.context.active_object
                    cube.name = f"Wall_{x}_{y}"
                    col.objects.link(cube)
                    bpy.context.scene.collection.objects.unlink(cube) # remove default collection

# builder = BlenderDungeonBuilder()
# builder.build()
`,
    unreal: `// ==========================================================
// UNREAL ENGINE - C++ EFFICIENT INSTANCED DUNGEON BUILDING
// ==========================================================
// Spawns Wall instances using UInstancedStaticMeshComponent
// for high efficiency rendering. Prevents raw actor spawn overhead.
// ==========================================================

#pragma once

#include "CoreMinimal.h"
#include "GameFramework/Actor.h"
#include "Components/InstancedStaticMeshComponent.h"
#include "ProceduralDungeon.generated.h"

UCLASS()
class AProceduralDungeon : public AActor
{
    GENERATED_BODY()
    
public:	
    AProceduralDungeon();

protected:
    virtual void BeginPlay() override;

    UPROPERTY(VisibleAnywhere, Category = "Components")
    UInstancedStaticMeshComponent* WallMeshInstances;

    UPROPERTY(EditAnywhere, Category = "Setup")
    UStaticMesh* WallAsset;

private:
    void GenerateLayout();
};

// --- ProceduralDungeon.cpp ---
#include "ProceduralDungeon.h"

AProceduralDungeon::AProceduralDungeon()
{
    PrimaryActorTick.bCanEverTick = false;

    // Create instanced static mesh component
    WallMeshInstances = CreateDefaultSubobject<UInstancedStaticMeshComponent>(TEXT("WallMeshInstances"));
    RootComponent = WallMeshInstances;
}

void AProceduralDungeon::BeginPlay()
{
    Super::BeginPlay();
    GenerateLayout();
}

void AProceduralDungeon::GenerateLayout()
{
    if (!WallAsset) return;
    
    // Assign mesh asset to instances
    WallMeshInstances->SetStaticMesh(WallAsset);
    WallMeshInstances->ClearInstances();

    const int32 GridWidth = 10;
    const int32 GridHeight = 10;
    const float TileSpacing = 200.0f;

    for (int32 X = 0; X < GridWidth; X++)
    {
        for (int32 Y = 0; Y < GridHeight; Y++)
        {
            if (FMath::RandRange(0.f, 1.f) > 0.4f)
            {
                FTransform SpawnTransform;
                SpawnTransform.SetLocation(FVector(X * TileSpacing, Y * TileSpacing, 0.f));
                
                // Add instance (high performance, single draw call)
                // BUG: Not tagging components correctly in hierarchy can cause
                // Garbage Collection leaks when actor is re-spawned at runtime.
                WallMeshInstances->AddInstance(SpawnTransform);
            }
        }
    }
}
`,
    unity: `// ==========================================================
// UNITY ENGINE - C# PROCEDURAL DUNGEON GRID INSTANTIATION
// ==========================================================
// Instantiates wall prefabs, manages coordinate bounds, and
// checks execution order safety when spawning dynamic structures.
// ==========================================================
using UnityEngine;
using System.Collections.Generic;

public class ProceduralDungeon : MonoBehaviour
{
    public GameObject wallPrefab;
    public int gridWidth = 10;
    public int gridHeight = 10;
    public float spacing = 2.0f;

    private List<GameObject> spawnedWalls = new List<GameObject>();

    void Start()
    {
        GenerateDungeon();
    }

    public void GenerateDungeon()
    {
        ClearDungeon();

        for (int x = 0; x < gridWidth; x++)
        {
            for (int z = 0; z < gridHeight; z++)
            {
                if (Random.value > 0.4f)
                {
                    Vector3 position = new Vector3(x * spacing, 0, z * spacing);
                    
                    // BUG: GC Allocation Spike. Calling GameObject.Instantiate in nested
                    // loops generates high memory allocations on scene load.
                    // For massive levels, this triggers GC spikes causing a visual frame stutter.
                    GameObject wall = Instantiate(wallPrefab, position, Quaternion.identity, this.transform);
                    wall.name = $"Wall_{x}_{z}";
                    
                    // BUG: Execution Order. If 'wall' components depend on
                    // GameManager states, Awake() triggers immediately, which
                    // may fail if GameManager hasn't finished its own initialization.
                    spawnedWalls.add(wall);
                }
            }
        }
    }

    private void ClearDungeon()
    {
        foreach (var wall in spawnedWalls)
        {
            Destroy(wall);
        }
        spawnedWalls.Clear();
    }
}
`
  },
  pathfinding: {
    blender: `# ==========================================================
# BLENDER 3D - PYTHON A* PATHFINDING ALGORITHM
# ==========================================================
# Basic Python search on custom grid arrays. Stalls rendering
# if path calculations exceed typical tick boundaries.
# ==========================================================
import heapq

class BlenderAStar:
    def __init__(self, grid):
        self.grid = grid
        self.w = len(grid[0])
        self.h = len(grid)

    def heuristic(self, a, b):
        return abs(a[0] - b[0]) + abs(a[1] - b[1])

    def find_path(self, start, target):
        # A* priority queue implementation
        open_set = []
        heapq.heappush(open_set, (0, start))
        came_from = {}
        g_score = {start: 0}
        
        # BUG: GIL Thread Blocking. Long loops running path computations
        # block the main UI window, stalling the animation loop.
        while open_set:
            current = heapq.heappop(open_set)[1]
            
            if current == target:
                path = []
                while current in came_from:
                    path.append(current)
                    current = came_from[current]
                return path[::-1]

            x, y = current
            # Check neighbors
            for dx, dy in [(-1,0), (1,0), (0,-1), (0,1)]:
                nx, ny = x + dx, y + dy
                if 0 <= nx < self.w and 0 <= ny < self.h:
                    if self.grid[ny][nx] == 0: # walkable
                        tentative_g = g_score[current] + 1
                        if (nx, ny) not in g_score or tentative_g < g_score[(nx, ny)]:
                            came_from[(nx, ny)] = current
                            g_score[(nx, ny)] = tentative_g
                            f = tentative_g + self.heuristic((nx, ny), target)
                            heapq.heappush(open_set, (f, (nx, ny)))
        return []
`,
    unreal: `// ==========================================================
// UNREAL ENGINE - C++ AI NAVMESH QUERY & PATHFINDING
// ==========================================================
// Uses Unreal NavigationSystemV1 wrapper to execute A* paths
// natively. Avoids typical CPU stutters during updates.
// ==========================================================

#pragma once

#include "CoreMinimal.h"
#include "AIController.h"
#include "NavigationSystem.h"
#include "EnemyPathfindingController.generated.h"

UCLASS()
class AEnemyPathfindingController : public AAIController
{
    GENERATED_BODY()

public:
    virtual void Tick(float DeltaTime) override;

    UPROPERTY(EditAnywhere, Category = "Pathfinding")
    AActor* TargetActor;

private:
    float Timer = 0.0f;
    const float PathfindThrottle = 0.5f; // Throttles search to 2Hz
};

// --- EnemyPathfindingController.cpp ---
#include "EnemyPathfindingController.h"
#include "Navigation/PathFollowingComponent.h"

void AEnemyPathfindingController::Tick(float DeltaTime)
{
    Super::Tick(DeltaTime);

    if (!TargetActor) return;

    Timer += DeltaTime;
    if (Timer >= PathfindThrottle)
    {
        Timer = 0.0f;

        // Fetch Native Navigation System (UNavigationSystemV1)
        UNavigationSystemV1* NavSys = FNavigationSystem::GetCurrent<UNavigationSystemV1>(GetWorld());
        if (NavSys)
        {
            // BUG: Circular header reference. Importing Controller variables in
            // other headers without forward declarations causes compilation stalls.
            MoveToActor(TargetActor, 50.0f); // Fires highly optimized native C++ path request
        }
    }
}
`,
    unity: `// ==========================================================
// UNITY ENGINE - C# A* CUSTOM PATHFINDER LOGIC
// ==========================================================
// Implements custom A* on Node classes. Minimizes garbage collection
// generation using array node pools instead of dynamic lists.
// ==========================================================
using UnityEngine;
using System.Collections.Generic;

public class CustomAStar : MonoBehaviour
{
    public struct PathNode
    {
        public int x;
        public int y;
        public int gCost;
        public int hCost;
        public int fCost;
        public int parentIndex;
    }

    public List<Vector2Int> FindPath(Vector2Int start, Vector2Int target, int[,] grid, int w, int h)
    {
        // BUG: GC Allocations. Creating list objects inside functions that run
        // frequently (like Tick/Update pathfind queries) causes heavy Garbage
        // Collection loops and CPU micro-stuttering.
        List<PathNode> openList = new List<PathNode>();
        HashSet<Vector2Int> closedSet = new HashSet<Vector2Int>();
        
        PathNode startNode = new PathNode {
            x = start.x, y = start.y, gCost = 0, 
            hCost = Mathf.Abs(start.x - target.x) + Mathf.Abs(start.y - target.y),
            parentIndex = -1
        };
        startNode.fCost = startNode.gCost + startNode.hCost;
        openList.Add(startNode);

        while (openList.Count > 0)
        {
            // Simple sorting (could be optimized with Binary Heap)
            openList.Sort((n1, n2) => n1.fCost.CompareTo(n2.fCost));
            PathNode current = openList[0];
            openList.RemoveAt(0);
            
            Vector2Int currentCoord = new Vector2Int(current.x, current.y);
            closedSet.Add(currentCoord);

            if (currentCoord == target)
            {
                // Reconstruct path list
                return ReconstructPath(current, openList);
            }
            
            // Check Orthogonal Directions
            foreach (var dir in new Vector2Int[] { Vector2Int.left, Vector2Int.right, Vector2Int.up, Vector2Int.down })
            {
                Vector2Int neighbor = currentCoord + dir;
                if (neighbor.x >= 0 && neighbor.x < w && neighbor.y >= 0 && neighbor.y < h)
                {
                    if (grid[neighbor.y, neighbor.x] == 0 && !closedSet.Contains(neighbor))
                    {
                        // Process node...
                    }
                }
            }
        }
        return null;
    }

    private List<Vector2Int> ReconstructPath(PathNode finalNode, List<PathNode> pool)
    {
        List<Vector2Int> path = new List<Vector2Int>();
        // Traverses parent indexes...
        return path;
    }
}
`
  }
};


// ==========================================
// TABS SWITCHING LOGIC
// ==========================================

function switchTab(tabId) {
  state.currentTab = tabId;
  
  // Update Buttons
  document.getElementById('tab-btn-benchmarks').classList.toggle('active', tabId === 'benchmarks');
  document.getElementById('tab-btn-directory').classList.toggle('active', tabId === 'directory');
  
  // Update Sections
  document.getElementById('section-benchmarks').classList.toggle('active', tabId === 'benchmarks');
  document.getElementById('section-directory').classList.toggle('active', tabId === 'directory');

  if (tabId === 'benchmarks') {
    // Restart animation loops
    initSimulations();
  } else {
    // Pause animation loops to save CPU
    stopSimulations();
    renderDirectoryTable();
  }
}


// ==========================================
// BENCHMARK ACTIONS & RENDERERS
// ==========================================

function selectChallenge(challengeId) {
  state.currentChallenge = challengeId;
  
  // Update list UI active states
  const options = ['physics', 'dungeon', 'pathfinding'];
  options.forEach(opt => {
    document.getElementById(`btn-challenge-${opt}`).classList.toggle('active', opt === challengeId);
  });
  
  // Update metadata box content
  const data = benchmarkData[challengeId];
  document.getElementById('challenge-meta-title').innerText = data.title;
  document.getElementById('challenge-meta-desc').innerText = data.desc;
  
  const specsContainer = document.querySelector('.specs-pill-container');
  specsContainer.innerHTML = '';
  data.specs.forEach(spec => {
    const pill = document.createElement('span');
    pill.className = 'spec-pill';
    pill.innerText = spec;
    specsContainer.appendChild(pill);
  });

  // Update Stats Table
  renderMetricsTable();

  // Update Errors List Cards
  renderErrorsGrid();

  // Reset Code Viewer & Python Snippets
  switchCodeTab(state.currentCodeModel);

  // Initialize/Restart the canvas simulations for the new challenge
  initSimulations();
}

function renderMetricsTable() {
  const challenge = benchmarkData[state.currentChallenge];
  const tbody = document.querySelector('#metrics-table tbody');
  tbody.innerHTML = '';

  challenge.metrics.forEach(row => {
    const tr = document.createElement('tr');
    
    // Status text wrapper
    let statusBadge = '';
    if (row.status === 'Passed') statusBadge = `<span class="badge-rec-solo"><span style="background-color:var(--green-glow); width:6px; height:6px; border-radius:50%; display:inline-block; margin-right:3px;"></span>Passed</span>`;
    else if (row.status === 'Warning') statusBadge = `<span class="badge-rec-both"><span style="background-color:var(--yellow-glow); width:6px; height:6px; border-radius:50%; display:inline-block; margin-right:3px;"></span>Warning</span>`;
    else statusBadge = `<span class="badge-rec-enterprise" style="background-color:rgba(225,29,72,0.08); border-color:rgba(225,29,72,0.2); color:var(--red-glow);"><span style="background-color:var(--red-glow); width:6px; height:6px; border-radius:50%; display:inline-block; margin-right:3px;"></span>Failed</span>`;

    tr.innerHTML = `
      <td><span class="model-badge ${row.badgeClass}">${row.model}</span></td>
      <td style="font-weight:600; text-align:center;">${row.iterations}</td>
      <td style="font-family:'JetBrains Mono', monospace; text-align:center;">${row.length} lines</td>
      <td style="font-family:'JetBrains Mono', monospace; text-align:center; color:var(--teal-glow);">${row.latency}</td>
      <td style="color:${row.errorCount > 0 ? 'var(--red-glow)' : 'var(--text-secondary)'}; font-size:0.8rem;">${row.errors}</td>
      <td>${statusBadge}</td>
    `;
    tbody.appendChild(tr);
  });
}

function renderErrorsGrid() {
  const challenge = benchmarkData[state.currentChallenge];
  const container = document.getElementById('errors-grid');
  container.innerHTML = '';

  const models = [
    { name: "Blender 3D (Python)", key: "blender", class: "card-blender", pillClass: "yellow", statusText: "Warnings" },
    { name: "Unreal Engine (C++)", key: "unreal", class: "card-unreal", pillClass: "yellow", statusText: "Warnings" },
    { name: "Unity (C#)", key: "unity", class: "card-unity", pillClass: "green", statusText: "0 Errors" }
  ];

  models.forEach(model => {
    const errors = challenge.errorsList[model.key];
    const hasBugs = errors.some(e => e.type === 'bug');
    const card = document.createElement('div');
    card.className = `error-card ${hasBugs ? 'has-error' : ''}`;
    
    let pillMarkup = `<span class="error-count-pill ${model.pillClass}">${model.statusText}</span>`;
    
    let listMarkup = '';
    errors.forEach(err => {
      const icon = err.type === 'bug' 
        ? `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>`
        : `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"></polyline></svg>`;
      listMarkup += `
        <div class="error-item ${err.type}">
          ${icon}
          <span>${err.text}</span>
        </div>
      `;
    });

    card.innerHTML = `
      <div class="error-card-title">
        <span>${model.name}</span>
        ${pillMarkup}
      </div>
      <div class="error-list">
        ${listMarkup}
      </div>
    `;
    container.appendChild(card);
  });
}

// Code Viewer Tabs
function switchCodeTab(modelId) {
  state.currentCodeModel = modelId;
  
  // Set tab UI active
  const models = ['blender', 'unreal', 'unity'];
  models.forEach(m => {
    document.getElementById(`code-tab-${m}`).classList.toggle('active', m === modelId);
  });

  // Get Code Content
  const code = pythonCodes[state.currentChallenge][modelId];
  const block = document.getElementById('code-block');
  block.textContent = code;
}

function copyCurrentCode() {
  const codeText = pythonCodes[state.currentChallenge][state.currentCodeModel];
  navigator.clipboard.writeText(codeText).then(() => {
    const copyBtn = document.getElementById('btn-copy-code');
    const originalText = copyBtn.innerHTML;
    copyBtn.innerHTML = `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="16"><polyline points="20 6 9 17 4 12"></polyline></svg>
      Copied!
    `;
    setTimeout(() => {
      copyBtn.innerHTML = originalText;
    }, 2000);
  });
}


// ==========================================
// ANIMATED INTERACTIVE SIMULATORS
// ==========================================

let simAnimationId = null;
let simTime = 0;

// Context objects for active simulations
const simCtx = {
  blender: null,
  unreal: null,
  unity: null
};

// Physics States
const physicsState = {
  platforms: [
    { x: 0, y: 200, w: 300, h: 40 },
    { x: 30, y: 140, w: 80, h: 10 },
    { x: 180, y: 130, w: 90, h: 10 },
    { x: 110, y: 90, w: 80, h: 10 }
  ],
  blender: { x: 40, y: 60, vx: 1.4, vy: 0, grounded: false, color: '#ff9800', dir: 1, jumpTimer: 0 },
  unreal: { x: 40, y: 60, vx: 2.2, vy: 0, grounded: false, color: '#38bdf8', dir: 1, jumpTimer: 0, compileTimer: 0 },
  unity: { x: 40, y: 60, vx: 1.8, vy: 0, grounded: false, color: '#ef4444', dir: 1, jumpTimer: 0, gcStutterTimer: 0, tunnelActive: false, fallThrough: false }
};

// Dungeon Generation States
const dungeonState = {
  blender: { rooms: [], hallways: [], step: 0, status: 'Drawing vertex arrays' },
  unreal: { rooms: [], hallways: [], step: 0, status: 'Compiling mesh transforms' },
  unity: { rooms: [], hallways: [], step: 0, status: 'Instantiating prefabs' }
};

// Pathfinding States
const pathState = {
  gridSize: 10,
  cellSize: 24, // 240 / 10
  grid: [
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 1, 1, 1, 0, 0, 1, 1, 1, 0],
    [0, 0, 0, 1, 0, 0, 1, 0, 0, 0],
    [0, 1, 0, 1, 1, 0, 1, 0, 1, 0],
    [0, 1, 0, 0, 0, 0, 0, 0, 1, 0],
    [0, 1, 1, 1, 1, 1, 1, 0, 1, 0],
    [0, 0, 0, 0, 0, 0, 1, 0, 1, 0],
    [0, 1, 1, 1, 1, 0, 1, 0, 0, 0],
    [0, 0, 0, 0, 1, 0, 0, 0, 1, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
  ],
  player: { x: 8, y: 8 },
  blender: { x: 0, y: 0, path: [], step: 0, timer: 0 },
  unreal: { x: 0, y: 0, path: [], step: 0, timer: 0, searchLock: 0 },
  unity: { x: 0, y: 0, path: [], step: 0, timer: 0, gcTicks: 0 }
};

function initSimulations() {
  stopSimulations();
  
  // Set up canvas references
  const canvasBlender = document.getElementById('canvas-blender');
  const canvasUnreal = document.getElementById('canvas-unreal');
  const canvasUnity = document.getElementById('canvas-unity');
  
  if (canvasBlender && canvasUnreal && canvasUnity) {
    simCtx.blender = canvasBlender.getContext('2d');
    simCtx.unreal = canvasUnreal.getContext('2d');
    simCtx.unity = canvasUnity.getContext('2d');
  } else {
    return;
  }

  // Reset internal states based on challenge
  simTime = 0;
  resetSimStates();

  // Start Loop
  loopSimulations();
}

function stopSimulations() {
  if (simAnimationId) {
    cancelAnimationFrame(simAnimationId);
    simAnimationId = null;
  }
}

function resetSimulations() {
  resetSimStates();
  
  // Clear diagnostics logs
  const logs = ['blender', 'unreal', 'unity'];
  logs.forEach(model => {
    const el = document.getElementById(`logs-${model}`);
    if (model === 'blender') {
      el.innerHTML = `
        <span class="log-line info">[0.0s] Initializing Blender Python context (bpy)...</span>
        <span class="log-line success">[0.1s] Script console initialized (Python 3.11)</span>
      `;
    } else if (model === 'unreal') {
      el.innerHTML = `
        <span class="log-line info">[0.0s] Initializing Unreal C++ GameLoop (AActor)...</span>
        <span class="log-line success">[0.1s] Viewport attached to UCharacterMovementComponent</span>
      `;
    } else {
      el.innerHTML = `
        <span class="log-line info">[0.0s] Initializing Unity MonoBehaviour (Mono)...</span>
        <span class="log-line success">[0.1s] Awake() completed. Rigidbody physics attached.</span>
      `;
    }
    el.scrollTop = 0;
  });

  // Re-trigger simulator
  if (!simAnimationId) {
    loopSimulations();
  }
}

function setSimSpeed(speed) {
  state.simulationSpeed = speed;
  document.getElementById('btn-speed-1').classList.toggle('active', speed === 1);
  document.getElementById('btn-speed-2').classList.toggle('active', speed === 2);
}

function addLogLine(model, message, type = 'info') {
  const el = document.getElementById(`logs-${model}`);
  if (!el) return;
  
  const span = document.createElement('span');
  span.className = `log-line ${type}`;
  span.innerText = `[${(simTime / 60).toFixed(1)}s] ${message}`;
  
  // Cap at 20 logs
  if (el.children.length > 20) {
    el.removeChild(el.firstChild);
  }
  
  el.appendChild(span);
  el.scrollTop = el.scrollHeight;
}

function resetSimStates() {
  // 1. Reset Physics Actors
  physicsState.blender = { x: 40, y: 100, vx: 1.4, vy: 0, grounded: false, color: '#ff9800', dir: 1, jumpTimer: 0 };
  physicsState.unreal = { x: 40, y: 100, vx: 2.2, vy: 0, grounded: false, color: '#38bdf8', dir: 1, jumpTimer: 0, compileTimer: 0 };
  physicsState.unity = { x: 40, y: 100, vx: 1.8, vy: 0, grounded: false, color: '#ef4444', dir: 1, jumpTimer: 0, gcStutterTimer: 0, tunnelActive: false, fallThrough: false };

  // 2. Pre-generate Dungeon stages
  generateDungeonMockData();

  // 3. Reset Pathfinding Actors
  pathState.player = { x: 8, y: 8 };
  pathState.blender = { x: 0, y: 0, path: [], step: 0, timer: 0 };
  pathState.unreal = { x: 0, y: 0, path: [], step: 0, timer: 0, searchLock: 0 };
  pathState.unity = { x: 0, y: 0, path: [], step: 0, timer: 0, gcTicks: 0 };
  
  // Compute initial paths
  pathState.blender.path = computeAStarPath({ x: 0, y: 0 }, pathState.player);
  pathState.unreal.path = computeAStarPath({ x: 0, y: 0 }, pathState.player);
  pathState.unity.path = computeAStarPath({ x: 0, y: 0 }, pathState.player);

  document.getElementById('status-unity').innerText = 'Running (60 FPS)';
  document.getElementById('status-unity').className = 'sim-status running';
}

function loopSimulations() {
  // Update state logic speed based on simulator toggle
  const cycles = state.simulationSpeed;
  for (let i = 0; i < cycles; i++) {
    updateSimulations();
  }

  drawSimulations();
  
  simTime++;
  simAnimationId = requestAnimationFrame(loopSimulations);
}

function updateSimulations() {
  if (state.currentChallenge === 'physics') {
    updatePhysics();
  } else if (state.currentChallenge === 'dungeon') {
    updateDungeon();
  } else if (state.currentChallenge === 'pathfinding') {
    updatePathfinding();
  }
}

// ------------------------------------------
// 1. PHYSICS UPDATE & RENDER
// ------------------------------------------

function updatePhysics() {
  const plat = physicsState.platforms;
  const pSize = 15; // Simulated Character size

  // --- BLENDER (STEADY RUNTIME, CONCISE SCRIPT) ---
  const b = physicsState.blender;
  
  // Left/Right movement
  if (b.dir === 1 && b.x > 240) { b.dir = -1; }
  else if (b.dir === -1 && b.x < 30) { b.dir = 1; }
  b.vx = b.dir * 1.3;

  // Jump logic
  b.jumpTimer++;
  if (b.grounded && b.jumpTimer > 130) {
    b.vy = -5.8; // JUMP
    b.grounded = false;
    b.jumpTimer = 0;
    addLogLine('blender', 'bpy.ops: Trigger object transform animation (frame Z)', 'info');
  }

  // Apply gravity
  b.vy += 0.2;
  if (b.vy > 8) b.vy = 8;

  // Move X & Resolve Collisions
  b.x += b.vx;
  plat.forEach(p => {
    if (checkAABB(b.x, b.y, pSize, pSize, p.x, p.y, p.w, p.h)) {
      if (b.vx > 0) b.x = p.x - pSize;
      else if (b.vx < 0) b.x = p.x + p.w;
    }
  });

  // Move Y & Resolve Collisions
  b.y += b.vy;
  b.grounded = false;
  plat.forEach(p => {
    if (checkAABB(b.x, b.y, pSize, pSize, p.x, p.y, p.w, p.h)) {
      if (b.vy > 0) {
        b.y = p.y - pSize;
        b.vy = 0;
        b.grounded = true;
      } else if (b.vy < 0) {
        b.y = p.y + p.h;
        b.vy = 0;
      }
    }
  });


  // --- UNREAL ENGINE (FASTEST C++, COMPILATION OVERHEAD BLOCK) ---
  const u = physicsState.unreal;

  // Live coding compile trigger simulator
  if (u.compileTimer > 0) {
    u.compileTimer--;
    if (u.compileTimer === 0) {
      addLogLine('unreal', 'Live Coding: Compiled successfully. Hot reload completed (1.2s).', 'success');
      addLogLine('unreal', 'TickComponent: Resuming physics sweep.', 'info');
    }
    return; // Freeze movement during compilation
  }

  // Periodically compile (every 8 seconds / 480 frames)
  if (simTime > 0 && simTime % 480 === 0) {
    u.compileTimer = 75; // 1.25 seconds reload time
    addLogLine('unreal', 'Warning: Live Coding triggered. Compiling AActor updates...', 'warning');
    return;
  }
  
  // Patrol
  if (u.dir === 1 && u.x > 240) { u.dir = -1; }
  else if (u.dir === -1 && u.x < 30) { u.dir = 1; }
  u.vx = u.dir * 2.2; // Native C++ speeds

  // Jump
  u.jumpTimer++;
  if (u.grounded && u.jumpTimer > 110) {
    u.vy = -6.8;
    u.grounded = false;
    u.jumpTimer = 0;
    addLogLine('unreal', 'TickComponent: Owner->AddActorLocalOffset(JumpDelta)', 'info');
  }

  // Gravity
  u.vy += 0.22;
  if (u.vy > 9) u.vy = 9;

  // Move X & Y steps (Sweep enabled)
  u.x += u.vx;
  u.y += u.vy;
  u.grounded = false;

  plat.forEach(p => {
    if (checkAABB(u.x, u.y, pSize, pSize, p.x, p.y, p.w, p.h)) {
      const overlapX = Math.min((u.x + pSize) - p.x, (p.x + p.w) - u.x);
      const overlapY = Math.min((u.y + pSize) - p.y, (p.y + p.h) - u.y);

      if (overlapX < overlapY) {
        if (u.vx > 0) u.x = p.x - pSize;
        else u.x = p.x + p.w;
        u.vx = 0;
      } else {
        if (u.vy > 0) {
          u.y = p.y - pSize;
          u.vy = 0;
          u.grounded = true;
        } else {
          u.y = p.y + p.h;
          u.vy = 0;
        }
      }
    }
  });


  // --- UNITY (GC STUTTERS & COLLIDER TUNNELING ERRORS) ---
  const y = physicsState.unity;

  // GC Stuttering
  if (y.gcStutterTimer > 0) {
    y.gcStutterTimer--;
    return; // Freeze movement (micro-stutter)
  }

  // Trigger GC Spike every 6 seconds (360 frames)
  if (simTime > 0 && simTime % 360 === 0) {
    y.gcStutterTimer = 8; // micro freeze
    addLogLine('unity', 'Garbage Collector: GC Spike detected! 2.4MB heap collected (Frame Drop).', 'warning');
    return;
  }

  // Fall reset
  if (y.fallThrough) {
    y.x = 40;
    y.y = 60;
    y.vx = 1.8;
    y.vy = 0;
    y.fallThrough = false;
    y.tunnelActive = false;
    addLogLine('unity', 'Resetting character position to spawn point...', 'info');
  }

  // Patrol
  if (y.dir === 1 && y.x > 240) { y.dir = -1; }
  else if (y.dir === -1 && y.x < 30) { y.dir = 1; }
  y.vx = y.dir * 1.8;

  // Jump
  y.jumpTimer++;
  if (y.grounded && y.jumpTimer > 115) {
    y.vy = -8.2; // High jump force
    y.grounded = false;
    y.jumpTimer = 0;
    addLogLine('unity', 'Update(): CharacterController.Move(JumpHeight)', 'info');
  }

  // Gravity
  y.vy += 0.32; // rapid acceleration
  if (y.vy > 13) y.vy = 13;

  // Move
  y.x += y.vx;
  y.y += y.vy;

  y.grounded = false;
  plat.forEach(p => {
    if (checkAABB(y.x, y.y, pSize, pSize, p.x, p.y, p.w, p.h)) {
      // BUG TRIGGER: Continuous Collision tunneling check.
      // If gravity speed is extremely high (falling down fast, vy > 10)
      // and collider is thin, AABB will skip the platform entirely.
      if (y.vy > 10 && y.y + pSize - y.vy < p.y) {
        y.tunnelActive = true;
        y.fallThrough = true;
        addLogLine('unity', 'Physics Error: Bounding Box Tunneling! Discrete check skipped collider.', 'error');
      } else {
        // Safe collision resolution
        if (y.vy > 0) {
          y.y = p.y - pSize;
          y.vy = 0;
          y.grounded = true;
        } else if (y.vy < 0) {
          y.y = p.y + p.h;
          y.vy = 0;
        }
      }
    }
  });

  // Out of bounds reset
  if (y.y > 240) {
    y.fallThrough = true;
  }
}

function checkAABB(ax, ay, aw, ah, bx, by, bw, bh) {
  return ax < bx + bw && ax + aw > bx && ay < by + bh && ay + ah > by;
}

function drawPhysics(ctx, actor, label) {
  // Clear Canvas
  ctx.fillStyle = '#020408';
  ctx.fillRect(0, 0, 300, 240);

  // Draw Platforms
  ctx.fillStyle = '#1e293b';
  physicsState.platforms.forEach(p => {
    ctx.fillRect(p.x, p.y, p.w, p.h);
    ctx.fillStyle = 'rgba(255,255,255,0.05)';
    ctx.fillRect(p.x, p.y, p.w, 2);
    ctx.fillStyle = '#1e293b';
  });

  // Draw Actor Glow
  ctx.shadowBlur = 10;
  ctx.shadowColor = actor.color;

  // Draw Actor Box
  ctx.fillStyle = actor.color;
  ctx.fillRect(actor.x, actor.y, 15, 15);
  
  // Reset shadow effects
  ctx.shadowBlur = 0;

  // Draw overlays visually
  if (label === 'unreal' && actor.compileTimer > 0) {
    // Compile spinner overlay
    ctx.fillStyle = 'rgba(2, 4, 8, 0.6)';
    ctx.fillRect(0, 0, 300, 240);
    
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(150, 110, 25, 0, (simTime % 30) / 30 * 2 * Math.PI);
    ctx.stroke();

    ctx.fillStyle = '#38bdf8';
    ctx.font = '700 9px monospace';
    ctx.textAlign = 'center';
    ctx.fillText('LIVE CODING RELOAD...', 150, 160);
    ctx.font = '500 8px monospace';
    ctx.fillText('Compiling AActor updates', 150, 175);
    ctx.textAlign = 'left';
  }

  if (label === 'unity') {
    if (actor.gcStutterTimer > 0) {
      ctx.strokeStyle = '#f87171';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(actor.x - 3, actor.y - 3, 21, 21);
      ctx.fillStyle = '#f87171';
      ctx.font = '700 8px monospace';
      ctx.fillText('GC STUTTER', actor.x - 20, actor.y - 8);
    } else if (actor.tunnelActive) {
      ctx.strokeStyle = '#ef4444';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(actor.x - 3, actor.y - 3, 21, 21);
      ctx.fillStyle = '#ef4444';
      ctx.font = '700 8px monospace';
      ctx.fillText('COLLIDER TUNNELING', actor.x - 40, actor.y - 8);
    }
  }
}

// ------------------------------------------
// 2. DUNGEON GENERATION UPDATE & RENDER
// ------------------------------------------

function generateDungeonMockData() {
  // BLENDER (STEADY RECT BUILDING)
  dungeonState.blender.rooms = [
    { x: 20, y: 30, w: 50, h: 40 },
    { x: 90, y: 40, w: 40, h: 50 },
    { x: 160, y: 35, w: 60, h: 45 },
    { x: 20, y: 120, w: 45, h: 45 },
    { x: 110, y: 130, w: 50, h: 40 },
    { x: 210, y: 110, w: 60, h: 50 }
  ];
  dungeonState.blender.hallways = [
    { x: 45, y: 50, w: 65, h: 3, vertical: false },
    { x: 110, y: 65, w: 70, h: 3, vertical: false },
    { x: 40, y: 70, w: 3, h: 70, vertical: true },
    { x: 40, y: 140, w: 90, h: 3, vertical: false },
    { x: 135, y: 150, w: 95, h: 3, vertical: false },
    { x: 240, y: 80, w: 3, h: 50, vertical: true }
  ];

  // UNREAL ENGINE (INSTANCED STATIC MESHES)
  dungeonState.unreal.rooms = [
    { x: 20, y: 30, w: 50, h: 40 },
    { x: 90, y: 40, w: 40, h: 50 },
    { x: 160, y: 35, w: 60, h: 45 },
    { x: 20, y: 120, w: 45, h: 45 },
    { x: 110, y: 130, w: 50, h: 40 },
    { x: 210, y: 110, w: 60, h: 50 }
  ];
  dungeonState.unreal.hallways = [
    { x: 45, y: 50, w: 65, h: 3 },
    { x: 110, y: 65, w: 70, h: 3 },
    { x: 40, y: 70, w: 3, h: 70 },
    { x: 40, y: 140, w: 90, h: 3 },
    { x: 135, y: 150, w: 95, h: 3 },
    { x: 240, y: 80, w: 3, h: 50 }
  ];

  // UNITY (PREFAB GRID TILES)
  dungeonState.unity.rooms = [
    { x: 20, y: 30, w: 50, h: 40 },
    { x: 90, y: 40, w: 40, h: 50 },
    { x: 160, y: 35, w: 60, h: 45 },
    { x: 20, y: 120, w: 45, h: 45 },
    { x: 110, y: 130, w: 50, h: 40 },
    { x: 210, y: 110, w: 60, h: 50 }
  ];
  dungeonState.unity.hallways = [
    { x: 45, y: 50, w: 65, h: 3 },
    { x: 110, y: 65, w: 70, h: 3 },
    { x: 40, y: 70, w: 3, h: 70 },
    { x: 40, y: 140, w: 90, h: 3 },
    { x: 135, y: 150, w: 95, h: 3 },
    { x: 240, y: 80, w: 3, h: 50 }
  ];
}

function updateDungeon() {
  const b = dungeonState.blender;
  const u = dungeonState.unreal;
  const y = dungeonState.unity;

  // Slowly progress generator steps to animate
  if (simTime % 45 === 0) {
    b.step = (b.step + 1) % 8;
    u.step = (u.step + 1) % 8;
    y.step = (y.step + 1) % 8;

    // Log diagnostic triggers
    if (b.step === 1) addLogLine('blender', 'DungeonBuilder: bpy.data.collections.new("Dungeon")', 'info');
    if (b.step === 3) addLogLine('blender', 'DungeonBuilder: Spawning bpy.ops.mesh.primitive_cube_add', 'info');
    if (b.step === 5) addLogLine('blender', 'Warning: Object collection redraw took 18.5ms (Main thread lag)', 'warning');

    if (u.step === 1) addLogLine('unreal', 'ProceduralDungeon: Initializing UInstancedStaticMeshComponent', 'info');
    if (u.step === 3) addLogLine('unreal', 'ProceduralDungeon: Instanced Static Meshes allocated in heap', 'info');
    if (u.step === 5) addLogLine('unreal', 'ProceduralDungeon: Spawned 124 instances (0.15ms tick)', 'success');

    if (y.step === 1) addLogLine('unity', 'ProceduralDungeon: Awake() caching wall prefabs', 'info');
    if (y.step === 3) addLogLine('unity', 'ProceduralDungeon: Instantiating modular tile components', 'info');
    if (y.step === 5) addLogLine('unity', 'Warning: Spawn loop generated 256KB GC garbage in 1.85ms', 'warning');
  }
}

function drawDungeon(ctx, modelKey) {
  ctx.fillStyle = '#020408';
  ctx.fillRect(0, 0, 300, 240);

  const stateObj = dungeonState[modelKey];

  if (modelKey === 'blender') {
    // RENDER BLENDER BSP SEQUENTIALLY (representing slower script parsing)
    if (stateObj.step >= 1) {
      ctx.strokeStyle = 'rgba(249, 115, 22, 0.1)';
      ctx.lineWidth = 1;
      for (let x = 0; x < 300; x += 50) {
        ctx.strokeRect(x, 0, 50, 240);
      }
    }
    if (stateObj.step >= 3) {
      ctx.fillStyle = '#1e293b';
      stateObj.hallways.forEach(h => {
        ctx.fillRect(h.x, h.y, h.w, h.h);
      });
    }
    if (stateObj.step >= 5) {
      stateObj.rooms.forEach((r, idx) => {
        // Draw slowly one by one based on step
        if (stateObj.step >= 5 + (idx % 3)) {
          ctx.fillStyle = 'rgba(249, 115, 22, 0.15)';
          ctx.fillRect(r.x, r.y, r.w, r.h);
          ctx.strokeStyle = '#f97316';
          ctx.lineWidth = 1.5;
          ctx.strokeRect(r.x, r.y, r.w, r.h);
        }
      });
    }
    if (stateObj.step >= 7) {
      ctx.fillStyle = 'rgba(249, 115, 22, 0.9)';
      ctx.font = '500 9px monospace';
      ctx.fillText("✓ Mesh Generation: 18.5ms (bpy Collection linked)", 15, 225);
    }
  }

  else if (modelKey === 'unreal') {
    // RENDER UNREAL ENGINE (INSTANT MULTI-DRAW COMPILATION)
    if (stateObj.step >= 1) {
      ctx.strokeStyle = 'rgba(14, 165, 233, 0.1)';
      ctx.lineWidth = 1;
      for (let x = 0; x < 300; x += 50) {
        ctx.strokeRect(x, 0, 50, 240);
      }
    }
    // Instant draw from step 3 onwards
    if (stateObj.step >= 3) {
      ctx.fillStyle = '#1e293b';
      stateObj.hallways.forEach(h => {
        ctx.fillRect(h.x, h.y, h.w, h.h);
      });
      stateObj.rooms.forEach(r => {
        ctx.fillStyle = 'rgba(14, 165, 233, 0.2)';
        ctx.fillRect(r.x, r.y, r.w, r.h);
        ctx.strokeStyle = '#0ea5e9';
        ctx.lineWidth = 1.5;
        ctx.strokeRect(r.x, r.y, r.w, r.h);
      });
    }
    if (stateObj.step >= 4) {
      ctx.fillStyle = '#0ea5e9';
      ctx.font = '500 9px monospace';
      ctx.fillText("✓ ISM Spawning: 0.15ms (1 Draw Call / GPU instanced)", 15, 225);
    }
  }

  else if (modelKey === 'unity') {
    // RENDER UNITY TILED INSTANTIATIONS WITH TRANSITIONS
    if (stateObj.step >= 1) {
      ctx.strokeStyle = 'rgba(239, 68, 68, 0.1)';
      ctx.lineWidth = 1;
      for (let x = 0; x < 300; x += 50) {
        ctx.strokeRect(x, 0, 50, 240);
      }
    }
    if (stateObj.step >= 3) {
      // Fade-in effect to represent Prefab loading
      const alpha = Math.min((stateObj.step - 2) / 4, 1);
      ctx.fillStyle = `rgba(30, 41, 59, ${alpha})`;
      stateObj.hallways.forEach(h => {
        ctx.fillRect(h.x, h.y, h.w, h.h);
      });

      stateObj.rooms.forEach(r => {
        ctx.fillStyle = `rgba(239, 68, 68, ${alpha * 0.15})`;
        ctx.fillRect(r.x, r.y, r.w, r.h);
        ctx.strokeStyle = `rgba(239, 68, 68, ${alpha})`;
        ctx.lineWidth = 1.5;
        ctx.strokeRect(r.x, r.y, r.w, r.h);
      });
    }
    if (stateObj.step >= 6) {
      ctx.fillStyle = '#ef4444';
      ctx.font = '500 9px monospace';
      ctx.fillText("✓ Prefab Instantiated: 1.85ms (GC overhead generated)", 15, 225);
    }
  }
}

// ------------------------------------------
// 3. PATHFINDING UPDATE & RENDER
// ------------------------------------------

function updatePathfinding() {
  const p = pathState;
  
  // Patrol Player target box around grid border
  if (simTime % 45 === 0) {
    const moves = [
      {x: 8, y: 4}, {x: 8, y: 1}, {x: 4, y: 1}, {x: 4, y: 4},
      {x: 1, y: 4}, {x: 1, y: 8}, {x: 5, y: 8}, {x: 8, y: 8}
    ];
    const curIdx = Math.floor(simTime / 180) % moves.length;
    p.player = moves[curIdx];

    // Recompute paths
    p.blender.path = computeAStarPath(p.blender, p.player);
    p.unreal.path = computeAStarPath(p.unreal, p.player);
    p.unity.path = computeAStarPath(p.unity, p.player);
    
    addLogLine('blender', 'BlenderAStar: Recalculating path array (4.85ms)', 'info');
    
    // Unreal logs native engine NavMesh search
    addLogLine('unreal', 'NavSys: QueryPathLine compiled in C++ (0.04ms)', 'success');

    // Unity logs GC allocations on lists
    addLogLine('unity', 'CustomAStar: FindPath() allocated 12KB (Node tracking lists)', 'warning');
  }

  // Translate positions along paths
  moveActorOnPath(p.blender);
  moveActorOnPath(p.unreal);
  moveActorOnPath(p.unity);
}

function moveActorOnPath(actor) {
  if (actor.path && actor.path.length > 0) {
    actor.timer++;
    if (actor.timer > 15) { // Walk 1 node per 15 ticks
      const nextNode = actor.path.shift();
      actor.x = nextNode.x;
      actor.y = nextNode.y;
      actor.timer = 0;
    }
  }
}

// Basic A* Graph Search for simulation paths
function computeAStarPath(start, target) {
  const grid = pathState.grid;
  const w = 10, h = 10;
  
  let queue = [{ x: start.x, y: start.y, path: [] }];
  let visited = Array(h).fill().map(() => Array(w).fill(false));
  visited[start.y][start.x] = true;

  while (queue.length > 0) {
    const curr = queue.shift();
    if (curr.x === target.x && curr.y === target.y) {
      return curr.path;
    }

    for (let [dx, dy] of [[-1,0], [1,0], [0,-1], [0,1]]) {
      const nx = curr.x + dx;
      const ny = curr.y + dy;

      if (nx >= 0 && nx < w && ny >= 0 && ny < h) {
        if (grid[ny][nx] === 0 && !visited[ny][nx]) {
          visited[ny][nx] = true;
          queue.push({
            x: nx,
            y: ny,
            path: [...curr.path, { x: nx, y: ny }]
          });
        }
      }
    }
  }
  return [];
}

function drawPathfinding(ctx, modelKey) {
  ctx.fillStyle = '#020408';
  ctx.fillRect(0, 0, 300, 240);

  const grid = pathState.grid;
  const cSize = pathState.cellSize;

  // Draw Grid Map
  for (let y = 0; y < 10; y++) {
    for (let x = 0; x < 10; x++) {
      if (grid[y][x] === 1) {
        ctx.fillStyle = '#1e293b'; // walls
        ctx.fillRect(x * cSize, y * cSize, cSize - 1, cSize - 1);
      } else {
        ctx.fillStyle = '#0d1117'; // walkable grid
        ctx.fillRect(x * cSize, y * cSize, cSize - 1, cSize - 1);
      }
    }
  }

  // Draw Player Target (Green Dot)
  ctx.fillStyle = '#10B981';
  ctx.beginPath();
  ctx.arc(pathState.player.x * cSize + cSize/2, pathState.player.y * cSize + cSize/2, 5, 0, 2*Math.PI);
  ctx.fill();

  // Handle Model chaser rendering
  if (modelKey === 'blender') {
    const s = pathState.blender;
    
    // Draw A* Path Vector line
    ctx.strokeStyle = 'rgba(249, 115, 22, 0.4)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(s.x * cSize + cSize/2, s.y * cSize + cSize/2);
    s.path.forEach(node => {
      ctx.lineTo(node.x * cSize + cSize/2, node.y * cSize + cSize/2);
    });
    ctx.stroke();

    // Draw Chaser
    ctx.fillStyle = '#ff9800';
    ctx.fillRect(s.x * cSize + 5, s.y * cSize + 5, cSize - 10, cSize - 10);
  }

  else if (modelKey === 'unreal') {
    const u = pathState.unreal;

    // Draw Path
    ctx.strokeStyle = 'rgba(14, 165, 233, 0.4)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(u.x * cSize + cSize/2, u.y * cSize + cSize/2);
    u.path.forEach(node => {
      ctx.lineTo(node.x * cSize + cSize/2, node.y * cSize + cSize/2);
    });
    ctx.stroke();

    // Draw Chaser
    ctx.fillStyle = '#38bdf8';
    ctx.fillRect(u.x * cSize + 5, u.y * cSize + 5, cSize - 10, cSize - 10);
  }

  else if (modelKey === 'unity') {
    const y = pathState.unity;

    // Path
    ctx.strokeStyle = 'rgba(239, 68, 68, 0.4)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(y.x * cSize + cSize/2, y.y * cSize + cSize/2);
    y.path.forEach(node => {
      ctx.lineTo(node.x * cSize + cSize/2, node.y * cSize + cSize/2);
    });
    ctx.stroke();

    // Draw
    ctx.fillStyle = '#ef4444';
    ctx.fillRect(y.x * cSize + 5, y.y * cSize + 5, cSize - 10, cSize - 10);
  }
}

// Simulation Draw Router
function drawSimulations() {
  if (state.currentChallenge === 'physics') {
    drawPhysics(simCtx.blender, physicsState.blender, 'blender');
    drawPhysics(simCtx.unreal, physicsState.unreal, 'unreal');
    drawPhysics(simCtx.unity, physicsState.unity, 'unity');
    
    document.getElementById('overlay-blender').innerText = '1.42ms tick';
    document.getElementById('overlay-unreal').innerText = '0.08ms tick';
    document.getElementById('overlay-unity').innerText = '0.24ms tick';
  } else if (state.currentChallenge === 'dungeon') {
    drawDungeon(simCtx.blender, 'blender');
    drawDungeon(simCtx.unreal, 'unreal');
    drawDungeon(simCtx.unity, 'unity');
    
    document.getElementById('overlay-blender').innerText = 'bpy meshes';
    document.getElementById('overlay-unreal').innerText = 'Instanced mesh';
    document.getElementById('overlay-unity').innerText = 'Modular prefabs';
  } else if (state.currentChallenge === 'pathfinding') {
    drawPathfinding(simCtx.blender, 'blender');
    drawPathfinding(simCtx.unreal, 'unreal');
    drawPathfinding(simCtx.unity, 'unity');
    
    document.getElementById('overlay-blender').innerText = 'Python A*';
    document.getElementById('overlay-unreal').innerText = 'NavMesh C++';
    document.getElementById('overlay-unity').innerText = 'Custom C#';
  }
}


// ==========================================
// AI TOOLS DIRECTORY LOGIC
// ==========================================

function renderDirectoryTable() {
  const tbody = document.getElementById('directory-table-body');
  tbody.innerHTML = '';

  // 1. Apply Filtering
  let filtered = aiToolsData.filter(tool => {
    // Search filter
    const matchesSearch = tool.name.toLowerCase().includes(state.filters.search.toLowerCase()) || 
                          tool.desc.toLowerCase().includes(state.filters.search.toLowerCase());
    
    // Stage filter
    const matchesStage = state.filters.stage === 'all' || tool.stage === state.filters.stage;
    
    // Integration filter
    const matchesIntegration = state.filters.integration === 'all' || 
                               tool.integration.includes(state.filters.integration);
    
    // Audience filter
    const matchesAudience = state.filters.audience === 'all' || 
                            tool.audience === 'Both' || 
                            tool.audience === state.filters.audience;
    
    // Price filter
    const matchesPrice = state.filters.price === 'all' || tool.price === state.filters.price;

    return matchesSearch && matchesStage && matchesIntegration && matchesAudience && matchesPrice;
  });

  // Update counter
  document.getElementById('total-tools-count').innerText = filtered.length;

  // 2. Sort Data
  filtered.sort((a, b) => {
    let valA = a[state.sortBy.field];
    let valB = b[state.sortBy.field];

    if (state.sortBy.field === 'name') {
      valA = a.name.toLowerCase();
      valB = b.name.toLowerCase();
    } else if (state.sortBy.field === 'price') {
      // Map pricing tiers to hierarchy value for sorting
      const priceVal = { 'Free': 1, 'Freemium': 2, 'Usage-based': 3, 'Paid': 4 };
      valA = priceVal[a.price];
      valB = priceVal[b.price];
    } else if (state.sortBy.field === 'quality') {
      valA = a.quality;
      valB = b.quality;
    }

    if (valA < valB) return state.sortBy.order === 'asc' ? -1 : 1;
    if (valA > valB) return state.sortBy.order === 'asc' ? 1 : -1;
    return 0;
  });

  // Display empty state
  const tableEl = document.getElementById('directory-table');
  const noResultsEl = document.getElementById('no-results-msg');
  if (filtered.length === 0) {
    tableEl.style.display = 'none';
    noResultsEl.style.display = 'flex';
    return;
  } else {
    tableEl.style.display = 'table';
    noResultsEl.style.display = 'none';
  }

  // 3. Render rows
  filtered.forEach(tool => {
    const tr = document.createElement('tr');
    
    // Logo color selection
    let logoColor = 'purple';
    if (tool.stage === 'Coding (Logic)') logoColor = 'purple';
    else if (tool.stage === 'Asset Generation (3D/2D)') logoColor = 'teal';
    else if (tool.stage === 'NPC Design') logoColor = 'orange';

    const initial = tool.name[0];

    // Stage badge
    let stageClass = 'coding';
    if (tool.stage === 'Asset Generation (3D/2D)') stageClass = 'assets3d';
    else if (tool.stage === 'NPC Design') stageClass = 'npc';

    // Pricing badge
    let priceClass = 'tier-free';
    if (tool.price === 'Freemium') priceClass = 'tier-freemium';
    else if (tool.price === 'Paid') priceClass = 'tier-paid';
    else if (tool.price === 'Usage-based') priceClass = 'tier-usage';

    // Rec badge
    let recBadge = '';
    if (tool.audience === 'Solo Indie') {
      recBadge = `<span class="badge-rec-solo">Solo Indie</span>`;
    } else if (tool.audience === 'Enterprise Studio') {
      recBadge = `<span class="badge-rec-enterprise">Enterprise</span>`;
    } else {
      recBadge = `<span class="badge-rec-both">Solo & Enterprise</span>`;
    }

    // Stars
    let stars = '★'.repeat(Math.floor(tool.quality)) + (tool.quality % 1 >= 0.5 ? '½' : '');

    tr.innerHTML = `
      <td>
        <div class="tool-name-col">
          <div class="tool-logo-placeholder ${logoColor}">${initial}</div>
          <div>
            <div class="tool-title">${tool.name}</div>
            <div class="tool-features-hint">${tool.desc.substring(0, 48)}...</div>
          </div>
        </div>
      </td>
      <td><span class="badge ${stageClass}">${tool.stage}</span></td>
      <td><span class="badge ${priceClass}">${tool.price}</span> <div style="font-size:0.7rem; color:var(--text-muted); margin-top:2px;">${tool.priceText}</div></td>
      <td style="font-family:'JetBrains Mono', monospace; font-size:0.8rem; color:var(--text-secondary);">${tool.integration}</td>
      <td>${recBadge}</td>
      <td><span class="rating-stars">${stars}</span> <span style="font-size:0.75rem; color:var(--text-muted); font-weight:500;">(${tool.quality})</span></td>
      <td><button class="control-btn" style="padding:0.35rem 0.75rem; font-size:0.75rem;" onclick="openDetailsModal('${tool.id}')">View Details</button></td>
    `;
    tbody.appendChild(tr);
  });
}

function applyFilters() {
  state.filters.search = document.getElementById('search-input').value;
  state.filters.stage = document.getElementById('filter-stage').value;
  state.filters.integration = document.getElementById('filter-integration').value;
  state.filters.audience = document.getElementById('filter-audience').value;
  state.filters.price = document.getElementById('filter-price').value;
  renderDirectoryTable();
}

function resetFilters() {
  document.getElementById('search-input').value = '';
  document.getElementById('filter-stage').value = 'all';
  document.getElementById('filter-integration').value = 'all';
  document.getElementById('filter-audience').value = 'all';
  document.getElementById('filter-price').value = 'all';
  
  state.filters = { search: '', stage: 'all', integration: 'all', audience: 'all', price: 'all' };
  renderDirectoryTable();
}

function sortTable(field) {
  // Toggle sort ordering
  if (state.sortBy.field === field) {
    state.sortBy.order = state.sortBy.order === 'asc' ? 'desc' : 'asc';
  } else {
    state.sortBy.field = field;
    state.sortBy.order = 'asc';
  }

  // Update icons
  const headers = ['name', 'price', 'quality'];
  headers.forEach(h => {
    const el = document.getElementById(`sort-icon-${h}`);
    if (h === field) {
      el.innerHTML = state.sortBy.order === 'asc' ? '&#9650;' : '&#9660;';
    } else {
      el.innerHTML = '&#8597;';
    }
  });

  renderDirectoryTable();
}


// ==========================================
// MODAL WORKFLOWS
// ==========================================

function openDetailsModal(toolId) {
  const tool = aiToolsData.find(t => t.id === toolId);
  if (!tool) return;

  // Populate info
  document.getElementById('modal-tool-name').innerText = tool.name;
  document.getElementById('modal-tool-stage').innerText = tool.stage;
  
  // Set stage color badge
  let stageClass = 'coding';
  if (tool.stage === 'Asset Generation (3D/2D)') stageClass = 'assets3d';
  else if (tool.stage === 'NPC Design') stageClass = 'npc';
  document.getElementById('modal-tool-stage').className = `stage-badge ${stageClass}`;

  // Logo Placeholder
  let logoColor = 'purple';
  if (tool.stage === 'Coding (Logic)') logoColor = 'purple';
  else if (tool.stage === 'Asset Generation (3D/2D)') logoColor = 'teal';
  else if (tool.stage === 'NPC Design') logoColor = 'orange';

  const logoEl = document.getElementById('modal-logo');
  logoEl.className = `modal-tool-logo ${logoColor}`;
  logoEl.innerText = tool.name[0];

  // Quick specs
  document.getElementById('modal-tool-price').innerText = tool.priceText;
  document.getElementById('modal-tool-integration').innerText = tool.integration;
  document.getElementById('modal-tool-audience').innerText = tool.audience;
  
  // Custom curve complexity rating
  let implementationCurve = 'Moderate (SDK Setup)';
  if (tool.id === 'rosebud' || tool.id === 'unitymuse') implementationCurve = 'Very Easy (No API keys)';
  if (tool.id === 'copilot') implementationCurve = 'Easy (IDE Plugin Install)';
  if (tool.id === 'godotcopilot') implementationCurve = 'Medium (Requires Local LLM server or API key)';
  document.getElementById('modal-tool-implementation').innerText = implementationCurve;

  // Text
  document.getElementById('modal-tool-desc').innerText = tool.desc;
  document.getElementById('modal-tool-audience-analysis').innerText = tool.audienceAnalysis;

  // Code Snippet
  document.getElementById('modal-code-snippet').textContent = tool.snippet;

  // Reveal Modal
  document.getElementById('details-modal').classList.add('active');
}

function closeModal(event) {
  // Close if click is outline close icon or background mask
  document.getElementById('details-modal').classList.remove('active');
}


// ==========================================
// APPLICATION STARTUP
// ==========================================

window.addEventListener('DOMContentLoaded', () => {
  // 1. Initialise the first benchmark view
  selectChallenge('physics');

  // 2. Render initial AI Directory Table
  renderDirectoryTable();
});
