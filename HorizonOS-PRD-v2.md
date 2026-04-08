# Horizon OS — Product Requirements Document v2.0

**Smart RV Space Operating System | Next-Generation Towable RV Intelligence Platform**

> Version: 2.0 (Upgraded Revision)
> Date: 2026-04-09
> Status: Final Draft for Review
> Scope: Full product definition — positioning, architecture, IA, navigation, UE/UI, Demo specification

---

## Revision History

| Version | Date | Author | Description |
|---------|------|--------|-------------|
| v1.0 | 2026-03 | Product Team | Initial unified integration PRD |
| v1.5 | 2026-03 | Product + UE/UI Team | Information architecture & navigation structure refinement |
| v2.0 | 2026-04 | Product + Architecture Team | Comprehensive upgrade — integrating v2 function definitions, benchmark insights, and full system architecture |

---

# Part I: Product Positioning

## 1. Horizon OS Is...

**Horizon OS** is a **voice-first, Agent-driven smart RV space operating system** designed for the North American towable RV market. It runs on an **AI host unit** and renders its visual interface on **43–75 inch smart TV displays** (16:9, FHD 1920x1080 / 4K 3840x2160).

### 1.1 What Horizon OS Is NOT

- It is **not** a traditional RV control panel scaled up to a big screen
- It is **not** a TV application — the TV is merely a display terminal
- It is **not** a touch-first interface — it is voice-first with remote control as backup
- It is **not** a device management console — it is a lifestyle intelligence platform

### 1.2 What Makes Horizon OS Different

| Dimension | Traditional RV Control | Benchmark (10.1" Touch Panel) | Horizon OS |
|-----------|----------------------|-------------------------------|------------|
| **Display** | Small LCD buttons | 10.1" touch screen | 43–75" TV display |
| **Interaction** | Physical buttons | Touch-first | Voice-first, remote-assisted |
| **Core Paradigm** | Device-by-device control | Module-based control panels | Agent + Scene + Space orchestration |
| **Intelligence** | None | Basic automation | LLM-powered Agent with proactive monitoring, suggestion, and control |
| **Content** | None | Basic status display | Full media, travel services, lifestyle experiences |
| **User Journey** | Find device → Press button | Find module → Find device → Control | Say what you want → Agent orchestrates → Scene executes |

### 1.3 Core Experience Thesis

> **The user faces a "RV Butler" (房车管家), not a wall of buttons.**

The primary interaction is **natural language**. The user says:
- "Set up camp mode" → Agent orchestrates leveling, awning, steps, slide-outs
- "Make it cozy for movie night" → Agent dims lights, drops screen, powers projector, sets sound mode
- "How long can we stay off-grid?" → Agent calculates battery, water, solar input, consumption rate

The system's value is measured not by how many devices it controls, but by how **effortlessly** the user lives in the RV space.

### 1.4 One-Line Definition

> **Horizon OS is a voice-first, Agent-driven smart RV space operating system where the RV Butler serves as the central intelligence, Scenes and Spaces organize the user experience, System Console provides professional-grade control, and Media/Travel services extend the RV lifestyle.**

---

## 2. Target Market & User

- **Market**: North American towable RV market (travel trailers, fifth wheels)
- **User Profile**: Experience-oriented RV owners who value comfort, safety, and intelligent assistance
- **Key Scenarios**: Camping, traveling, off-grid living, entertainment, daily RV life
- **Language**: English (primary), with full localization architecture

---

# Part II: System Architecture

## 3. Five-Layer System Architecture

```
┌──────────────────────────────────────────────────────────────┐
│                    L1 — Interaction Layer                     │
│  Voice (Primary) | Remote Control | Mobile App | Hard Switches│
├──────────────────────────────────────────────────────────────┤
│                    L2 — Intelligence Layer                    │
│  RV Butler (Agent) | ASR/NLU/Dialog | Scene Engine           │
│  Message Hub | Safety Engine | State Bus / Digital Twin       │
├──────────────────────────────────────────────────────────────┤
│                    L3 — Capability Layer                      │
│  ┌─────────────────┐  ┌──────────────────┐                  │
│  │ Control Axis     │  │ Service Axis     │                  │
│  │ • Lighting       │  │ • Music (Spotify)│                  │
│  │ • Climate        │  │ • Video (Netflix) │                  │
│  │ • Water & Heat   │  │ • Maps / Nav     │                  │
│  │ • Energy         │  │ • Weather        │                  │
│  │ • Devices        │  │ • Calendar       │                  │
│  │ • Appliances     │  │ • Travel Planner │                  │
│  │ • Chassis/Camp   │  │ • Future Services│                  │
│  └─────────────────┘  └──────────────────┘                  │
├──────────────────────────────────────────────────────────────┤
│                    L4 — Integration Layer                     │
│  IoT Gateway | Smart Breaker Panel | BMS Interface           │
│  HVAC Interface | Water/Pump Controls | Sensor Bus           │
├──────────────────────────────────────────────────────────────┤
│                    L5 — Platform Layer                        │
│  AI Host | Local/Cloud Model | Voice Engine | OTA            │
│  Logging | Config | Permissions | TV Display Output           │
└──────────────────────────────────────────────────────────────┘
```

## 4. System Capability Framework

### 4.1 Control Capabilities (Space Control Axis)

These capabilities are **mature and well-defined** in the v2 function specification. The following summary preserves that structure:

| Domain | Sub-Systems | Key Capabilities |
|--------|------------|-----------------|
| **Lighting** | Interior zones (Living, Bedroom, Bathroom), Exterior | On/Off, Brightness, Color Temp, Scene Linkage |
| **Climate** | Air Conditioning, Ventilation Fans, Winter Vents | Mode (Cool/Heat/Dehumidify/Fan/Auto/Sleep), Temp, Fan Speed, Direction |
| **Water & Heat** | Tanks, Pumps, Water Purifier (RO), Water Heater, Anti-freeze | Tank levels, Pump on/off, TDS monitoring, Filter life, Scheduled heating, Anti-freeze |
| **Energy** | Charging (Slow/Fast/Solar), Discharging (V2L/V2H/V2V), DCAC, DCDC, Batteries | Charge status, Solar MPPT, Discharge modes, Battery levels, Auto strategies |
| **Devices & Mechanisms** | Awning, Steps, Stabilizer Jacks, Slide-outs, Lift Table, Blinds | On/Off, Scene linkage, Wind/Rain sensor auto-retract, Position memory |
| **Appliances** | Fridge, Washer, Dryer, Range Hood, Induction Cooktop, Oven, A/V Equipment | Power on/off, Temperature, Programs, Media device control |
| **Chassis / Camping** | One-touch Camp Setup, One-touch Break Camp | Sequential actions with safety checks |

### 4.2 Agent Capabilities

| Capability | Description |
|-----------|-------------|
| **Natural Language Understanding** | Process voice commands, multi-turn dialog, contextual understanding |
| **Task Orchestration** | Decompose user intent into multi-device, multi-step action sequences |
| **Proactive Monitoring** | Continuously monitor battery, water, weather, device health |
| **Proactive Suggestions** | Offer context-aware recommendations (energy saving, travel, maintenance) |
| **Proactive Control** | Auto-execute safety actions (DCDC auto-enable, awning retract in rain) |
| **State Translation** | Translate complex system states into natural language explanations |
| **Service Dispatch** | Route requests to appropriate services (music, video, maps, weather) |
| **Learning & Adaptation** | Learn user preferences, habits, and optimize suggestions over time |

### 4.3 Service Ecosystem Capabilities

| Service | Description | Integration |
|---------|-------------|-------------|
| **Music** | Spotify-based music playback, ambient soundscapes, scene playlists | A/V system control |
| **Video** | Netflix-based streaming, casting, local media, device selection | Projector/TV/Sound system |
| **Maps & Navigation** | Real-time location, route planning, campground search, POI discovery | Travel planning |
| **Weather** | Current conditions, multi-day forecast, destination weather, alerts | Travel & safety |
| **Calendar & Schedule** | Daily agenda, departure reminders, maintenance scheduling | Proactive notifications |
| **Travel Planner** | AI-powered trip suggestions, campsite recommendations, supply alerts | Maps, weather, energy |
| **Future Extensions** | Smart campground services, RV community, emergency services | Open API architecture |

### 4.4 Content & Lifestyle Capabilities

| Capability | Description |
|-----------|-------------|
| **Ambient Atmosphere** | Dynamic backgrounds, themed visuals, Live Photo scenes |
| **Scene Music** | Context-aware music (sunset, campfire, road trip, relaxation) |
| **Visual Themes** | 6 travel-inspired themes with complete visual systems |
| **RV Butler Personality** | Warm, trustworthy, competent digital companion |

### 4.5 Global Capabilities

| Capability | Description |
|-----------|-------------|
| **Message Center** | Unified notifications — alerts, reminders, suggestions, travel tips |
| **Quick Center** | Global overlay — volume, brightness, network, casting, Bluetooth, language |
| **Settings** | Account, language, network, time/date, voice config, theme, about |
| **Security** | Fault alerts, safety interlocks, confirmation workflows, permission control |

---

# Part III: Information Architecture & Navigation

## 5. Information Architecture Principles

### Principle 1: Navigation Serves User Tasks, Not Engineering Modules
The main navigation is organized by **what the user wants to do**, not by engineering subsystem.

### Principle 2: Default Light Path, Deep Path When Needed
- **Light path**: Voice → Home → Scenes → Spaces (covers 80% of daily use)
- **Deep path**: System Console → Sub-system → Parameter-level control (for professional needs)

### Principle 3: Control, Content, and Diagnostics Coexist as Equals
Control is not the only story. Travel, Music, Video, Vitals are all first-class citizens.

### Principle 4: Global Entries Are Few and Strong
Only three global persistent entries: **RV Butler**, **Global Messages**, **Quick Center**.

### Principle 5: Every Deep Function Is Voice-Reachable
Even the deepest System Console page must be accessible via a single voice command.

## 6. Navigation Structure (Final)

### 6.1 L0 — Global Persistent Layer

```
┌──────────────────────────────────────────────────────────────────┐
│ [RV Butler Avatar]            [Messages 🔔]    [Quick Center ⚙] │
└──────────────────────────────────────────────────────────────────┘
```

| Entry | Position | Trigger |
|-------|----------|---------|
| **RV Butler** | Top-left, always visible | Voice button on remote, wake word, tap |
| **Global Messages** | Top-right, badge count | New alert/reminder/suggestion |
| **Quick Center** | Top-right | Remote menu button, voice "open quick center" |

### 6.2 L1 — Primary Navigation (8 Modules)

> Navigation priority follows v2 function definition with professional integration judgment.

| # | Module | Icon Concept | Description |
|---|--------|-------------|-------------|
| 1 | **Home** | House | Central dashboard — Butler stage, status overview, scene shortcuts, content entries |
| 2 | **Spaces** | Room layout | Organized by RV living zones — Living, Bedroom, Bathroom, Kitchen, Outdoor |
| 3 | **Scenes** | Magic wand | Scene engine frontend — preset and custom scenes for one-touch orchestration |
| 4 | **Travel** | Compass | On-the-road services — maps, weather, calendar, campgrounds, trip suggestions |
| 5 | **Music** | Music note | Music content & playback — Spotify integration, ambient soundscapes, scene playlists |
| 6 | **Video** | Play button | Video content & viewing — Netflix, casting, device selection |
| 7 | **Vitals** | Heartbeat | System health center — alerts, diagnostics, maintenance, energy reports |
| 8 | **System** | Gear | Full system console — professional-grade sub-system control and configuration |

### 6.3 L2 — Secondary Pages

#### Home
- Home Dashboard (single main page)
  - RV Butler main stage (dynamic avatar + voice subtitle bar)
  - Today's Status Overview (environment, energy, water)
  - RV Health Summary (battery %, water levels, alerts)
  - High-frequency Scene Cards (Camp, Movie, Sleep, Morning)
  - Quick Device Cards (Climate, Lighting)
  - Music Quick Card
  - Schedule & Alarm Card
  - Proactive Suggestions from Butler
  - Travel Inspiration Card (weather, destination suggestion)

#### Spaces
- Space Overview (all spaces at a glance)
- **Living Room** — Lighting, climate, blinds, entertainment devices
- **Bedroom** — Lighting, atmosphere, climate zone, winter vent, sleep scene entry
- **Bathroom** — Lighting, ventilation fan, water heater, anti-freeze summary
- **Kitchen / Bar** — Lighting, fridge, range hood, cooktop, oven, RO purifier, water usage
- **Outdoor** — Awning, steps, stabilizer jacks, drain valve, camping actions

#### Scenes
- Scene Home (all scenes organized by category)
- **Essential Scenes**
  - One-Touch Camp Setup — Level → Jacks → Slide-outs → Awning → Steps → Unlock
  - One-Touch Break Camp — Reverse sequence with safety confirmation
  - Good Morning — Bedroom lights, music, water pump, water heater, blinds, climate
  - Good Night — Dim/off lights, music, close blinds, climate timer, inverter off, water pump off
  - Away Mode — Climate off, lights off, blinds closed, inverter off, doors locked
- **Lifestyle Scenes**
  - Movie Night — Close blinds, dim lights, projector on, screen down, sound system on
  - Cooking — Kitchen lights, range hood, ventilation
  - Bath Ready — Water heater on (scheduled), ventilation, lighting
  - Reading — Ambient light, quiet climate
  - Outdoor Relax — Awning, outdoor lights, ambient music
  - All Lights On / All Lights Off
  - Hot Water — Water heater to target temperature
  - Drain All — Open all drain valves
- **Safety Scenes** (auto-triggered)
  - Low Battery Protection — Auto DCDC, load shedding notification
  - Rain Protection — Auto awning retract
  - Freeze Protection — Anti-freeze activation
  - Gray Water Full Alert — Drainage suggestion
  - Fault Protection — Auto shutdown with confirmation
- **Custom Scenes** — User-defined combinations

#### Travel
- **Map & Navigation** — Current location, route search, route preview, campgrounds, POI
- **Weather** — Current conditions, multi-day forecast, destination weather, travel weather alerts
- **Calendar & Schedule** — Today's agenda, departure reminders, maintenance schedule
- **Campgrounds & POI** — Campground recommendations, national parks, scenic stops, supply points
- **Travel Suggestions** — AI-powered route advice, weather-based suggestions, supply alerts, overnight recommendations
- **Journey Log** — Trip history — departures, waypoints, current location, destinations with photos and Wiki data

#### Music
- **Music Home** — Recommended playlists, recently played, scene shortcuts, current output device
- **Now Playing** — Current track, play/pause, prev/next, progress bar, volume
- **Playlists** — Favorites, recently played, custom playlists
- **Ambient Soundscapes** — Sunset, Lakeside, Road Trip, Sleep, Campfire
- **Music Sources** — Spotify account, Bluetooth devices

#### Video
- **Video Home** — Recommended content, recently watched, platform entries, movie night shortcut
- **Recommended** — Platform picks, travel-related content, favorites, watch later
- **Continue Watching** — Last played, recent history
- **Casting** — Current cast status, device list, session control
- **Playback Device** — TV / Projector selection with screen & sound system linkage

#### Vitals
- **Message Center** — System notifications, execution feedback, travel reminders, schedule reminders
- **Alert Center** — HVAC faults, thermal faults, water system faults, energy anomalies, device faults, protection triggers
- **Health Report** — Full vehicle status — water, energy, temperature, key devices, trend analysis
- **Maintenance & Lifespan** — RO filter life, TDS readings, UV杀菌 status, water circuit杀菌 status, fault history
- **Butler Suggestions** — Energy saving tips, camping tips, anti-freeze guidance, travel recommendations, scene suggestions
- **Maintenance Schedule & Records** — Planned maintenance, completed maintenance, service history

#### System (Console)
- **System Overview** — All sub-system status summary, anomaly highlights, automation status
- **0 — AI Host** — Power on/off (screen off, voice active), Volume, Brightness, Bluetooth, Casting
- **1 — Lighting & Blinds** — Zone-based (Outdoor, Living, Bedroom, Bathroom), brightness, color temp, blinds, scene linkage
- **2 — Climate Management** — HVAC (modes: Cool/Heat/Dehumidify/Fan/Auto/Sleep), temp range, fan speed, ventilation fans (direction, speed, zone), winter vents
- **3 — Energy Management** — Charging (Slow/Fast/Solar with status), Discharging (V2L/V2H/V2V), DCAC, DCDC (auto-enable at 20%), batteries, energy trends
- **4 — Water System** — Water tanks (fresh/gray levels + temp), pumps (domestic/self-priming), drain valves, water purification (UV杀菌, water circuit杀菌, RO with TDS + filter life), water heater (temp, schedule), anti-freeze
- **5 — RV Facilities** — Awning (wind/rain auto-retract), Steps (door/camp linkage), Stabilizer Jacks (alarm linkage), Slide-outs, Lift Table (position memory)
- **6 — Appliances** — Screen/Projector, Fridge (temp, mode), TV (brightness), Washer, Dryer, Range Hood (speed, light), Induction Cooktop, Oven, Sound System
- **Automation & Linkage** — Camp linkage, break-camp linkage, wind/rain triggers, low battery strategy, anti-freeze strategy, recommended actions

### 6.4 L3 — Deep Pages

Parameter-level control pages, fault detail pages, automation configuration pages, scene parameter editing pages. All accessible via voice and deep navigation.

### 6.5 L4 — Overlays & Floating Panels

| Overlay | Trigger | Content |
|---------|---------|---------|
| **Voice Feedback Layer** | Voice activation | Butler avatar state, subtitle bar, processing animation |
| **Quick Center** | Menu button / voice | Volume, brightness, network, casting, Bluetooth, language |
| **Confirmation Layer** | High-risk actions | Action list, preconditions, confirm/cancel, progress |
| **Alert Layer** | Critical alerts | Fault details, recommended action, acknowledge |
| **Now Playing Mini** | Music playing | Mini player bar with controls, accessible from any page |

---

# Part IV: Key Module Reinforcement

## 7. Service — Digital Service Ecosystem

### 7.1 Product Positioning

The Service axis transforms Horizon OS from a **control system** into a **lifestyle platform**. It leverages the large screen and AI host to deliver digital experiences that enrich the RV lifestyle.

### 7.2 Module Architecture

```
Service Ecosystem
├── Travel Services (first-class L1 navigation — Travel module)
│   ├── Maps & Navigation (GPS, routing, campgrounds, POI)
│   ├── Weather (current, forecast, alerts, destination)
│   ├── Calendar & Schedule (daily agenda, reminders)
│   ├── Campground Discovery (recommendations, availability, amenities)
│   ├── Travel Suggestions (AI-curated routes, seasonal tips)
│   └── Journey Log (trip history, waypoints, photos, Wiki)
│
├── Media Services (first-class L1 navigation — Music & Video)
│   ├── Music (Spotify integration, ambient soundscapes)
│   └── Video (Netflix, casting, local media)
│
└── Butler Services (embedded across all modules)
    ├── Proactive Suggestions (energy, travel, maintenance)
    ├── Smart Reminders (weather alerts, departure prep, low supplies)
    └── Lifestyle Tips (camping tips, seasonal advice)
```

### 7.3 Service- Control Integration Points

Services and controls connect through three hubs:
1. **RV Butler** — "Play sunset music and dim the lights" (Music + Lighting)
2. **Scene Engine** — Movie Night scene (Video + Lighting + Blinds + Projector + Sound)
3. **Message Center** — "Rain expected, retract awning?" (Weather + Devices)

## 8. Vitals — System Health Center

### 8.1 Product Positioning

Vitals is the **medical record and wellness advisor** for the RV. It's not just a dashboard — it's a **diagnostic intelligence** system that monitors, alerts, explains, and recommends.

### 8.2 Vitals Architecture

```
Vitals
├── Dashboard (Overview)
│   ├── Overall Health Score (0–100)
│   ├── Active Alerts (count + severity)
│   ├── System Status Tiles (Water, Energy, Climate, Devices, Appliances)
│   └── Trend Sparklines (24h energy, water consumption, battery)
│
├── Message Center
│   ├── All Messages (chronological feed)
│   ├── System Notifications
│   ├── Execution Feedback ("AC set to 72°F in sleep mode")
│   ├── Travel Reminders
│   └── Schedule Reminders
│
├── Alert Center
│   ├── Active Alerts (prioritized by severity)
│   │   ├── Critical (requires immediate action)
│   │   ├── Warning (attention needed soon)
│   │   └── Info (awareness only)
│   ├── Alert Categories: HVAC / Thermal / Water / Energy / Devices / Safety
│   ├── Alert Detail: description, affected system, recommended action, history
│   └── Alert History (searchable, filterable)
│
├── Health Report
│   ├── Water System Status
│   │   ├── Fresh water level & trend
│   │   ├── Gray water level & trend
│   │   ├── Water consumption rate (gallons/day)
│   │   ├── Estimated remaining usage time
│   │   └── Purification system status
│   ├── Energy System Status
│   │   ├── Battery levels (12V & 110V)
│   │   ├── Solar input (current & daily total)
│   │   ├── Charging status & estimated completion
│   │   ├── Power consumption rate
│   │   ├── Estimated off-grid remaining time
│   │   └── Energy flow diagram
│   ├── Climate System Status
│   │   ├── Indoor/outdoor temperature & humidity
│   │   ├── PM2.5 indoor reading
│   │   ├── CO2 level
│   │   └── HVAC operational status
│   └── Weekly/Monthly Trends
│       ├── Energy consumption trend
│       ├── Water usage trend
│       └── Temperature history
│
├── Maintenance & Lifespan
│   ├── RO Filter Life (percentage, replacement date estimate)
│   ├── TDS Reading (current, history graph)
│   ├── UV杀菌 Status & Cycle
│   ├── Water Circuit杀菌 Status
│   ├── Fault History (timeline with severity codes)
│   ├── Maintenance Schedule (upcoming, overdue, completed)
│   └── Service Records
│
└── Butler Suggestions
    ├── Energy Saving Tips ("Reduce AC to 75°F to extend battery by 4 hours")
    ├── Camping Tips ("Fresh water at 38% — consider refilling before heading to next site")
    ├── Anti-freeze Guidance ("Tonight's low: 28°F — anti-freeze protection recommended")
    ├── Travel Recommendations ("Weather clear for next 3 days — good window for mountain route")
    └── Scene Suggestions ("Sunset in 45 minutes — activate Campfire scene?")
```

### 8.3 Vitals in the Agent Context

The RV Butler uses Vitals data to:
- **Proactively alert**: "Battery at 22% — I've enabled DCDC charging"
- **Explain status**: "You have about 6 hours of power left at current usage"
- **Suggest actions**: "Gray water at 85% — I recommend draining before the campground trip"
- **Generate reports**: "Here's your weekly energy report — solar covered 60% of needs"

## 9. Video — Entertainment Hub

### 9.1 Product Positioning

Video transforms the large screen from a **control display** into an **entertainment experience**. It's the user's portal to streaming, casting, and media consumption — leveraging the very same display that serves as the control interface.

### 9.2 Video Architecture

```
Video
├── Home
│   ├── Featured / Recommended (Netflix integration)
│   ├── Continue Watching (pick up where you left off)
│   ├── Movie Night Shortcut (one-tap: dim lights + projector + screen + sound)
│   └── Travel Content (RV lifestyle, camping, road trip shows)
│
├── Browse & Search
│   ├── Platform Entry (Netflix)
│   ├── Search (title, actor, genre, director)
│   ├── My List / Favorites
│   └── Recently Watched
│
├── Now Playing
│   ├── Full-screen playback
│   ├── Transport Controls (play/pause/next/prev)
│   ├── Subtitle & Audio Settings
│   └── Mini Mode (picture-in-picture when navigating away)
│
├── Casting
│   ├── Cast Status (active/inactive)
│   ├── Cast Device Discovery
│   ├── Cast Session Control
│   └── Cast Guide (how to cast)
│
└── Playback Device
    ├── TV Mode (default)
    ├── Projector Mode (auto-link: screen + projector + sound)
    └── Device Status (power, input source, volume)
```

### 9.3 Video — System Integration Boundary

| Belongs to Video Module | Belongs to System Console |
|------------------------|--------------------------|
| Content browsing & search | TV power on/off |
| Playback controls | Projector power on/off |
| Casting session management | Screen (幕布) up/down |
| Playback device selection | Sound system (功放) power & mode |
| Movie Night scene trigger | Source input switching |

## 10. Travel / Journey — On-the-Road Intelligence

### 10.1 Product Positioning

Travel is the **adventure companion** module. It turns the large screen into a trip planning and navigation hub, providing context-aware travel intelligence that combines maps, weather, campground discovery, and AI-powered suggestions.

### 10.2 Travel Architecture

```
Travel
├── Map & Navigation
│   ├── Current Location (GPS-based, large map display)
│   ├── Route Planning
│   │   ├── Enter destination
│   │   ├── Route preview with ETA
│   │   ├── Turn-by-turn overview (overview mode, not driving mode)
│   │   └── Multiple route options
│   ├── Campground Search
│   │   ├── Nearby campgrounds
│   │   ├── Filter (full hookup, partial, dry, amenities)
│   │   ├── Availability & pricing
│   │   └── Reviews & ratings
│   ├── POI Discovery
│   │   ├── Gas stations, dump stations, propane refill
│   │   ├── Grocery stores, RV supply shops
│   │   ├── Restaurants, attractions
│   │   └── National & state parks
│   └── Saved Places
│       ├── Favorite campgrounds
│       ├── Frequent destinations
│       └── Home base
│
├── Weather
│   ├── Current Conditions (temp, humidity, wind, UV, visibility)
│   ├── Hourly Forecast (next 24 hours)
│   ├── Multi-day Forecast (7-day)
│   ├── Destination Weather
│   ├── Severe Weather Alerts
│   └── Travel Weather Advisory ("Storm expected Thursday — consider early departure")
│
├── Calendar & Schedule
│   ├── Today's Agenda
│   ├── Departure Reminders ("Camp check-out at 11:00 AM")
│   ├── Maintenance Due Dates
│   └── Trip Milestones
│
├── Campgrounds & Attractions
│   ├── Recommended Campgrounds (based on location, preferences, season)
│   ├── National Parks Guide
│   ├── Scenic Stops & Viewpoints
│   ├── RV-Friendly Overnight Spots
│   └── Supply Points (water, dump, propane)
│
├── Travel Suggestions (AI-Powered)
│   ├── Route Recommendations ("Take the scenic route through Blue Ridge — 2h longer but worth it")
│   ├── Weather-Based Tips ("Clear skies this weekend — great time for stargazing at Joshua Tree")
│   ├── Supply Alerts ("Low on fresh water — refill recommended at next stop")
│   ├── Seasonal Suggestions ("Fall foliage peak in 2 weeks — plan Vermont route")
│   └── Smart Timing ("Leave by 8 AM to avoid afternoon thunderstorms on I-70")
│
└── Journey Log
    ├── Current Trip
    │   ├── Route map with timeline
    │   ├── Waypoints with timestamps
    │   └── Auto-captured highlights (photos, locations)
    ├── Trip History
    │   ├── Past trips list
    │   ├── Trip statistics (miles, days, campgrounds visited)
    │   ├── Photo albums per trip
    │   └── Wiki-style place cards
    └── Trip Summary Reports
        ├── Total distance & time
        ├── Favorite campsites
        └── Cost tracking (optional)
```

### 10.3 Travel — Agent Integration

The RV Butler enriches travel through proactive intelligence:
- "Your next campground is 40 minutes away. Weather looks clear."
- "Based on your battery level, I recommend a full-hookup site tonight."
- "There's a scenic overlook 5 miles ahead — want me to mark it?"
- "Sunset at 7:15 PM tonight at your destination — great for photos."

## 11. RV Butler — Voice Agent & Visual Identity

### 11.1 Product Positioning

The RV Butler is the **soul of Horizon OS**. It is not a microphone button in the corner — it is the system's **message hub, control hub, and unified service entry point**. The Butler knows every device, every state, every service, and serves as the bridge between the user and the RV space.

### 11.2 Butler Visual Identity

#### Character Design
- **Style**: Abstract, warm, premium — NOT a cartoon character or robot
- **Form**: Flowing light orb / energy sphere with subtle personality expressions
- **Color**: Adapts to current theme (warm amber for Western Road, cool blue for Ocean, etc.)
- **Scale**: Medium presence on Home (main stage), compact presence on other pages

#### Animation States

| State | Visual | Audio | Duration |
|-------|--------|-------|----------|
| **Idle** | Gentle breathing pulse, subtle particle drift | None | Continuous |
| **Awakening** | Quick brighten, particle burst, eye-like focus points appear | Wake chime | 0.5s |
| **Listening** | Active particle flow toward center, waveform ripples | None (listening) | While speaking |
| **Thinking** | Internal rotation, processing particles, warm glow shifts | Soft processing tone | 0.5–3s |
| **Executing** | Directed energy flow outward, action ripples | Confirmation tone | 0.5–1s |
| **Responding** | Soft glow expansion, text subtitle appears | TTS voice | While speaking |
| **Error** | Brief red flash, settle to amber | Error tone | 1s then idle |
| **Notification** | Gentle pulse with badge indicator | Notification chime | Until acknowledged |
| **Offline** | Dim, static, particles slow | None | Until reconnected |

### 11.3 Butler Presence Across the System

| Context | Butler Presence | Behavior |
|---------|----------------|----------|
| **Home** | Main stage — large avatar, voice subtitle bar, suggestions | Full interactive presence |
| **Any L1 page** | Compact avatar in top-left corner, expandable | Can be activated by voice at any time |
| **Voice activation** | Overlay — avatar expands, subtitle bar appears, background dims | Full attention mode |
| **Scene execution** | Mini overlay — execution progress, action list | Shows what's happening |
| **Alert** | Alert overlay with Butler visual + message | Safety-critical attention |
| **Idle screensaver** | Ambient mode — Butler as part of themed atmosphere | Peaceful, non-intrusive |

### 11.4 Butler Personality Traits

| Trait | Expression |
|-------|-----------|
| **Trustworthy** | Calm, consistent, always knows the RV state |
| **Warm** | Natural language, not robotic; uses context appropriately |
| **Intelligent** | Proactive suggestions, learns preferences, anticipates needs |
| **In Control** | Handles complex multi-device orchestration seamlessly |
| **Companion** | Part of the RV experience, not just a tool |

---

# Part V: Theme System

## 12. Visual Theme Architecture

### 12.1 Theme Design Philosophy

Themes in Horizon OS are not just color palette swaps — they are **complete atmosphere systems** that transform the visual and emotional character of the entire interface. Each theme tells a story of North American RV travel.

### 12.2 Theme Collection

| Theme | Inspiration | Color Palette | Background |
|-------|------------|---------------|------------|
| **Western Road** | Desert highways, golden sunsets | Amber, warm brown, burnt orange, deep navy | Live Photo: desert sunset with slow-moving clouds |
| **Lakeside Glow** | Mountain lakes at dawn | Soft blue, pale green, mist white, deep teal | Live Photo: calm lake with gentle ripples |
| **Mountain Mist** | Alpine forests, foggy mornings | Forest green, slate gray, pine, warm gold | Live Photo: mountain peaks with drifting mist |
| **Ocean Breeze** | Pacific coastline, sea spray | Ocean blue, sea foam, sandy beige, coral accent | Live Photo: ocean waves with sunset glow |
| **Morning Forest** | Dewy forest trails, first light | Fresh green, warm yellow, bark brown, soft white | Live Photo: forest canopy with sun rays |
| **Sunset Glow** | Campsite evening, fire warmth | Deep purple, warm orange, soft pink, dark teal | Live Photo: sunset sky with campfire warmth |

### 12.3 Theme System Components

For each theme, the following must be defined:

| Component | Description |
|-----------|-------------|
| **Background** | Live Photo / animated background with theme atmosphere |
| **Color Tokens** | Primary, secondary, accent, surface, on-surface colors |
| **Card Style** | Background blur, opacity, border, shadow |
| **Button Style** | Filled, outlined, text variants with theme colors |
| **Butler Adaptation** | Avatar color, particle color, glow color |
| **Icon Style** | Line weight, fill color, active state |
| **Typography** | Font color, hierarchy contrast (maintains readability) |
| **Status Colors** | Success (green), Warning (amber), Error (red) — consistent across themes |
| **Transition** | Smooth theme switch animation (1.5s crossfade) |

### 12.4 Theme Switching

- Voice: "Switch to Ocean theme" / "Change to Mountain theme"
- Settings: Theme gallery with live preview
- Auto (future): Time-of-day or weather-based theme switching

### 12.5 Readability Guarantee

All themes must maintain:
- **Minimum contrast ratio**: 4.5:1 for body text (WCAG AA)
- **Card background**: Semi-transparent with blur to ensure text legibility over Live Photo backgrounds
- **Critical status indicators**: Always use standard status colors (red/amber/green) regardless of theme
- **FHD and 4K consistency**: Same visual weight, proportional spacing

---

# Part VI: UE/UI Design Specification

## 13. UE/UI Design Principles

### 13.1 Large Screen Information Hierarchy

```
┌─────────────────────────────────────────────────────────────────┐
│ [Butler]                              [Messages] [Quick Center] │  ← Global bar (always visible)
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│                        CONTENT AREA                             │  ← Main content (cards, maps, media)
│                   (adapts per module/page)                      │
│                                                                 │
│                                                                 │
├─────────────────────────────────────────────────────────────────┤
│  Home  |  Spaces  |  Scenes  |  Travel  | Music | Video | Vitals | System  │  ← Navigation bar
└─────────────────────────────────────────────────────────────────┘
```

### 13.2 Voice-First Page Strategy

Pages are designed to be **understandable through voice alone**:
- Every page has a **voice-readable summary** that the Butler can narrate
- Cards and controls have **semantic labels** for voice navigation
- The Butler can **describe the current page** when asked: "What am I looking at?"
- Voice commands **navigate directly**: "Open energy page", "Show me the living room"

### 13.3 Remote Control Focus Logic

| Action | Behavior |
|--------|----------|
| **D-Pad Up/Down** | Move focus between cards/sections within current page |
| **D-Pad Left/Right** | Switch between L1 navigation modules (bottom bar) |
| **Enter/OK** | Activate focused element (open detail, toggle switch, select option) |
| **Back** | Return to previous page level |
| **Home** | Jump to Home dashboard |
| **Voice Button** | Activate Butler listening mode |
| **Menu** | Open Quick Center overlay |

**Focus rules**:
- Focus state must be **clearly visible** at 3m viewing distance (min 3px border glow)
- Focus moves in **logical reading order** (top-to-bottom, left-to-right within zones)
- Only **one focus** exists at any time
- Page content **never scrolls** horizontally — only vertical scrolling within content area
- Navigation bar **never loses focus context** — always shows current module

### 13.4 Control Pages vs. Service Pages

| Aspect | Control Pages (Spaces, System) | Service Pages (Music, Video, Travel) |
|--------|-------------------------------|--------------------------------------|
| **Layout** | Structured cards with status + controls | Rich content with immersive visuals |
| **Visual Weight** | Status-forward, information-dense | Content-forward, experience-rich |
| **Interaction** | Toggle, slider, parameter adjustment | Browse, play, search, view |
| **Feedback** | Immediate state change confirmation | Playback progress, loading states |
| **Voice Pattern** | "Set X to Y", "Turn on/off X" | "Play X", "Search for X", "Show me X" |

### 13.5 Animation & Transition Principles

| Type | Principle | Duration |
|------|-----------|----------|
| **Page transition** | Slide + fade, direction-aware | 300ms |
| **Card activation** | Scale + glow highlight | 200ms |
| **Toggle/Switch** | Smooth fill animation | 150ms |
| **Butler state change** | Organic particle morph | 300-500ms |
| **Scene execution** | Sequential action reveal | 100ms per action |
| **Theme switch** | Crossfade with color transition | 1500ms |
| **Background** | Slow, subtle movement (not distracting) | Continuous |
| **Loading** | Butler thinking animation | Context-dependent |

### 13.6 Immersive Experience Principles

1. **Background always alive**: Live Photo or subtle animated background, never static
2. **Information on glass**: Content cards use frosted glass effect over the background
3. **Butler as companion**: Always present, always helpful, never intrusive
4. **Scene as story**: Executing a scene feels like beginning an experience, not pressing buttons
5. **Space as place**: Entering a space page feels like stepping into that room

---

## 14. Page Layout Specifications

### 14.1 Home Dashboard Layout

```
┌──────────────────────────────────────────────────────────────────┐
│ [🐕 Butler]     Today • Apr 9 • Phoenix, AZ    [🔔 3] [⚙]     │
├──────────────────────────────────────────────────────────────────┤
│                                                                  │
│  ┌──────────────────────┐  ┌──────────────┐  ┌───────────────┐ │
│  │    BUTLER STAGE       │  │  Environment │  │  RV Health    │ │
│  │  (Voice subtitle bar) │  │  Indoor 72°F │  │  🔋 78%      │ │
│  │  "Good morning!       │  │  Outdoor 88°F│  │  💧 62%      │ │
│  │   Ready for the day?" │  │  Humidity 45%│  │  ⚡ Solar: On │ │
│  │                       │  │  PM2.5: Good │  │  🔋 12V: OK  │ │
│  └──────────────────────┘  └──────────────┘  └───────────────┘ │
│                                                                  │
│  ┌────┐ ┌────┐ ┌────┐ ┌────────────────────────────────────┐  │
│  │Camp│ │Movie│ │Sleep│ │         Quick Devices              │  │
│  │ ⛺  │ │ 🎬  │ │ 🌙  │ │  [Climate 72°F]  [Living Room 💡] │  │
│  └────┘ └────┘ └────┘  │  [Kitchen 🔥]    [Water Pump 💧]   │  │
│                         └────────────────────────────────────┘  │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │ 🎵 Now Playing: Sunset Playlist — Track 3    [▶] [⏭]    │  │
│  └──────────────────────────────────────────────────────────┘  │
│  ┌────────────────────┐  ┌──────────────────────────────────┐ │
│  │  Today's Schedule   │  │  Butler Suggests                 │ │
│  │  • 10:00 Check out  │  │  "Great weather for hiking at    │ │
│  │  • 14:00 Arrive Sedona│ │   Sedona — want me to find      │ │
│  │  • 19:00 Sunset @ camp│ │   trail recommendations?"       │ │
│  └────────────────────┘  └──────────────────────────────────┘ │
│                                                                  │
├──────────────────────────────────────────────────────────────────┤
│  🏠 Home  |  🏠 Spaces  |  ✨ Scenes  |  🧭 Travel  |  🎵 Music |  📺 Video  |  💓 Vitals  |  ⚙ System  │
└──────────────────────────────────────────────────────────────────┘
```

### 14.2 Space Page Layout

```
┌──────────────────────────────────────────────────────────────────┐
│ [🐕]  Spaces > Living Room                          [🔔] [⚙]   │
├──────────────────────────────────────────────────────────────────┤
│                                                                  │
│  ┌─────────────────────────────────┐  ┌───────────────────────┐│
│  │        SPACE STATUS              │  │     QUICK CONTROLS    ││
│  │   Temperature: 72°F             │  │                       ││
│  │   Humidity: 45%                 │  │  [💡 Lights ON]       ││
│  │   Lighting: 3 active            │  │  [🌡 AC Cool 72°F]    ││
│  │   Devices: TV, Sound System     │  │  [📺 Blinds Open]     ││
│  │                                 │  │  [🔊 Sound: Stereo]   ││
│  └─────────────────────────────────┘  └───────────────────────┘│
│                                                                  │
│  ┌────────────────────────────────────────────────────────────┐ │
│  │                    DEVICE CARDS                             │ │
│  │  ┌─────────┐  ┌─────────┐  ┌─────────┐  ┌─────────┐     │ │
│  │  │ 📺 TV    │  │ 🎬 Proj │  │ 📻 Amp  │  │ 🎵 Stream│     │ │
│  │  │ ON       │  │ OFF     │  │ ON      │  │ Playing │     │ │
│  │  └─────────┘  └─────────┘  └─────────┘  └─────────┘     │ │
│  └────────────────────────────────────────────────────────────┘ │
│                                                                  │
│  ┌──────────────────────────────┐  ┌──────────────────────────┐│
│  │    RELATED SCENES             │  │    SYSTEM DEEP DIVE      ││
│  │  [🎬 Movie Night]            │  │  [💡 Lighting Details]   ││
│  │  [🌙 Sleep Mode]             │  │  [🌡 Climate Details]    ││
│  │  [🌅 Morning Mode]           │  │  [📺 A/V Equipment]      ││
│  └──────────────────────────────┘  └──────────────────────────┘│
│                                                                  │
├──────────────────────────────────────────────────────────────────┤
│  Navigation Bar                                                  │
└──────────────────────────────────────────────────────────────────┘
```

### 14.3 Responsive Design Rules

| Resolution | Card Size | Font Body | Font Heading | Spacing | Navigation |
|-----------|-----------|-----------|--------------|---------|------------|
| **1920×1080 (FHD)** | 240×180px | 16px | 24px | 16px | 48px height |
| **3840×2160 (4K)** | 480×360px | 32px | 48px | 32px | 96px height |

All measurements scale linearly (2x) from FHD to 4K. Design system uses **rem-based** units relative to a base that adapts to resolution.

---

# Part VII: Unified Device Model

## 15. Universal Device Object Model

For long-term extensibility, all devices/systems use a unified model:

```typescript
interface Device {
  // Identity
  id: string;
  name: string;
  space: 'living' | 'bedroom' | 'bathroom' | 'kitchen' | 'outdoor' | 'chassis';
  domain: 'lighting' | 'climate' | 'water' | 'energy' | 'device' | 'appliance' | 'chassis';

  // State
  online: boolean;
  powerState: 'on' | 'off' | 'standby';
  operationalState: 'idle' | 'running' | 'fault' | 'maintenance';
  currentValue?: number; // temperature, brightness, water level, etc.
  unit?: string; // °F, %, gallons, etc.

  // Controls
  controls: Control[];
  modes?: Mode[];
  scheduling?: ScheduleSupport;

  // Automation
  sceneLinkage: boolean;
  autoStrategy?: AutoStrategy;
  sensorTriggers?: SensorTrigger[];

  // Safety
  alerts: Alert[];
  protectionConditions?: ProtectionCondition[];
  requiresConfirmation: boolean;

  // Lifecycle
  hasLifespan: boolean;
  lifespanPercent?: number;
  maintenanceSchedule?: MaintenanceItem[];
  faultHistory: FaultRecord[];
}
```

## 16. Control Source Priority

| Priority | Source | Example |
|----------|--------|---------|
| 1 (Highest) | Safety / Protection Logic | Overheat shutdown, overload protection |
| 2 | Hardware Local Override | Physical emergency stop, manual switch |
| 3 | System Auto-linkage | DCDC auto-enable at 20%, awning retract in rain |
| 4 | User Active Control | Voice, remote, app, screen |
| 5 (Lowest) | Recommendation | Butler suggestion (not auto-executed) |

---

# Part VIII: Demo Specification

## 17. Web Demo Architecture

### 17.1 Purpose
A browser-based interactive Demo that showcases Horizon OS's visual design, navigation structure, and interaction model. Suitable for stakeholder review, investor demonstrations, and design validation.

### 17.2 Tech Stack
- **Framework**: Next.js 16 + React + TypeScript
- **Styling**: Tailwind CSS + CSS variables for theming
- **Animation**: Framer Motion for page transitions and Butler animations
- **Layout**: Responsive grid system with FHD/4K scaling
- **State Management**: React hooks + Context for theme and navigation

### 17.3 Demo Pages (Priority Order)

| Priority | Page | Description |
|----------|------|-------------|
| **P0** | Home Dashboard | Full home layout with Butler, status cards, scene shortcuts |
| **P0** | Navigation System | Working L1 navigation with transitions |
| **P0** | Theme Switching | All 6 themes with live switching |
| **P1** | Spaces — Living Room | Space page with device cards and controls |
| **P1** | Scenes — Scene Home | Scene categories with execution animation |
| **P1** | Butler Voice Simulation | Clickable voice activation with state animations |
| **P2** | System — Energy | Energy dashboard with charts |
| **P2** | Vitals — Health Report | Health overview with trend sparklines |
| **P2** | Music — Now Playing | Music player with ambient mode |
| **P3** | Travel — Map View | Map placeholder with weather overlay |
| **P3** | Video — Home | Video browsing with casting UI |
| **P3** | Quick Center Overlay | Floating quick settings panel |

### 17.4 Demo Interaction Model
- **Mouse click** = remote control navigation (simulated D-pad)
- **Keyboard arrows** = remote D-pad navigation
- **Enter** = remote OK button
- **Esc** = remote Back button
- **Space** = voice activation trigger
- **T** = cycle themes
- **1–8** = jump to L1 modules

---

# Appendix A: Scene Engine — Complete Scene Definitions

## Essential Scenes

### Good Morning (早安模式)
Default actions (all editable):
1. Bedroom lights ON (configurable: on/off, brightness)
2. Morning music (configurable: on/off, volume, content)
3. Water pump ON (configurable: on/off)
4. Water heater ON (configurable: on/off)
5. Blinds OPEN (configurable: on/off)
6. Air conditioning ON (configurable: on/off, temperature, fan speed)
7. Kitchen appliance power ON — induction cooktop, range hood, water purifier (configurable: on/off)

### Good Night (睡眠模式)
1. Bedroom lights dim/off (configurable: on/off, brightness)
2. Sleep music (configurable: on/off, volume, content)
3. Blinds CLOSE (configurable: on/off)
4. Air conditioning timer (configurable: off time, temperature, fan speed)
5. Inverter OFF — no 220V to AC, fridge, sound system (configurable: on/off or reduced power)
6. Water pump OFF (configurable: on/off)

### Welcome Home (回家模式)
1. Main door UNLOCK (configurable)
2. Steps EXTEND (configurable)
3. Air conditioning ON (configurable: on/off, temperature, fan speed, duration)
4. Living room lights ON (configurable)
5. Outdoor lights ON — sequential inside-out, 5s intervals
6. Welcome greeting (configurable)
7. Blinds OPEN (configurable)
8. Inverter ON

### Away Mode (离家模式)
1. Air conditioning OFF (configurable)
2. Lights OFF (configurable)
3. Blinds CLOSED (configurable)
4. Inverter OFF
5. Doors LOCKED

### Movie Night (观影模式)
1. Blinds CLOSED (configurable)
2. Lights DIM/OFF (configurable: off or dimmed)
3. Projector POWER ON
4. Screen DOWN

### One-Touch Camp Setup (扎营模式)
Sequential with safety checks:
1. Auto-level → Stabilizer jacks DOWN → Slide-outs EXTEND → Door unlock → Steps extend → Awning open → Storage compartments unlock
(All sub-actions configurable)

### One-Touch Break Camp (拔营模式)
Reverse sequence:
1. Stabilizer jacks UP → Door lock → Steps retract → Awning retract → Storage lock → Interior lights OFF
(All sub-actions configurable)

## Appendix B: Voice Command Reference (Examples)

| Intent | Voice Command | System Response |
|--------|--------------|----------------|
| Scene | "Set up camp" | Execute Camp Setup scene with confirmation |
| Scene | "Movie time" | Execute Movie Night scene |
| Control | "Turn off bedroom lights" | Direct control |
| Control | "Set AC to 72 degrees" | Direct control with confirmation |
| Control | "Dim the living room lights" | Reduce brightness 20% |
| Query | "How much water do we have?" | "Fresh water is at 62% — about 1.5 days of normal use" |
| Query | "How's the battery?" | "Main battery at 78%, solar charging at 120W. Estimated 6 hours to full" |
| Service | "Play some road trip music" | Open Music, play Road Trip playlist |
| Service | "What's the weather tomorrow?" | Show weather for current/destination location |
| Service | "Find a campground nearby" | Open Travel > Campground search |
| Travel | "How far to Sedona?" | Show distance, ETA, route preview |
| System | "Switch to Ocean theme" | Theme crossfade transition |
| Agent | "Can we stay off-grid tonight?" | Analyze battery, water, solar forecast → "Yes, with current usage you have ~18 hours of power and 1 day of water" |

---

# Appendix C: Glossary

| Term | Definition |
|------|-----------|
| **RV Butler** | The AI agent persona — voice-first interface, system orchestrator, and lifestyle companion |
| **Scene** | A pre-configured set of actions that execute together to accomplish a user task |
| **Space** | A physical zone in the RV (Living, Bedroom, Bathroom, Kitchen, Outdoor) |
| **System Console** | Professional-grade sub-system control interface for parameter-level management |
| **Quick Center** | Global floating panel for system-level quick settings |
| **Domain** | A control subsystem category (Lighting, Climate, Water, Energy, Devices, Appliances, Chassis) |
| **Agent** | The LLM-powered intelligence that understands, orchestrates, and proactively manages the RV |
| **Digital Twin** | The real-time virtual representation of the RV's physical state |
| **Vitals** | The health monitoring and diagnostics module |

---

> **End of Horizon OS PRD v2.0**
> This document represents the comprehensive upgrade revision integrating all prior PRD versions, the v2 architecture function definitions, and benchmark analysis insights.
