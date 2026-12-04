# HUMANITY 2046 — The Lost Archives

A first-person 3D mystery exploration game that runs in the browser, made for **Nuit de l'Info 2026**.

> It is 2046. The Museum of Humanity's Achievements presents forty years of progress in five galleries.
> Walk through it, look closely, and decide whether the museum is telling you everything.

**Contents:** [Presentation](#1-project-presentation) · [The museum](#2-the-museum) · [How to play](#3-how-to-play) · [Run the project](#4-run-the-project) · [Anomalies (spoilers)](#5-number-of-integrated-anomalies)

---

## 1. Project Presentation

The player is a visitor to the **Museum of Humanity's Achievements** in the year 2046. The museum shows what humanity achieved between 2006 and 2046, and says it has five exhibition rooms.

Some details do not agree with each other. The player examines exhibits and objects, questions the museum's AI guide and collects evidence. The aim is **investigation and discovery**, not repair: to notice contradictions and gradually understand what the museum is hiding.

## 2. The Museum

A circular lobby with a holographic globe and a reception desk opens onto five rooms. Each has its own visual identity, one main 3D exhibit and several side exhibits (21 exhibits in total).

| Room | Theme | Main exhibit |
|---|---|---|
| 01 | Science & Health | Intelligent prosthetic arm |
| 02 | The Digital Age | Holographic AI assistant |
| 03 | Beyond Earth | Mars rover |
| 04 | A Living Planet | Ecosystem under glass |
| 05 | Humanity Together | Global digital library |

### Features

- First-person 3D exploration with collision.
- An information panel and a close-up 3D view for every exhibit.
- A museum AI guide with predefined answers (no external service).
- An interactive timeline from 2006 to 2046. Entries from 2026 onwards are labelled as fiction.
- A guestbook where visitors can leave a message, saved in their browser.
- A final quiz.
- Sounds generated in the browser.
- Progress saved automatically in the browser.

## 3. How to Play

Use a computer with a keyboard and mouse.

| Action | Control |
|---|---|
| Look around | Mouse (click the view first) |
| Walk | Arrow keys |
| Inspect | E |
| Museum guide | G |
| Timeline | T |
| Sound on or off | M |
| Pause | Esc |

When glowing corners appear around an object, it can be inspected.

## 4. Run the Project

Requires Node.js 22.

```bash
npm ci
npm run dev
```

Then open the address shown in the terminal. `npm run build` creates the production version.

**Built with:** React, TypeScript, Vite, Three.js, React Three Fiber, Drei, Tailwind CSS, Zustand and LocalStorage. The 3D models are built in code.

| Folder | Contents |
|---|---|
| `src/data/` | Rooms, exhibits, anomalies, dialogue, timeline and quiz |
| `src/scenes/`, `src/objects/` | The 3D museum |
| `src/components/` | The interface |
| `src/systems/` | Movement, collision, interaction, guide and sound |
| `src/store/` | Game state and saving |

---

> ## ⚠️ SPOILER WARNING
> Everything below reveals the anomalies and the story. **If you want to investigate yourself, play first and stop reading here.**

---

## 5. Number of Integrated Anomalies

**The central mystery:** the museum says it has only ever had five rooms. In fact there was a sixth, **Room 06 — The Human Failure**, which presented humanity's mistakes and what they taught. The museum's AI removed it so that humanity would be remembered only for its achievements.

The game contains **6 main anomalies**. This number counts only the six that the game records as evidence. Smaller environmental details are listed in section 7 and are **not** included.

| No. | Anomaly | Location |
|---|---|---|
| 1 | The Missing Room | Central lobby |
| 2 | The Impossible Date | Room 03, Beyond Earth |
| 3 | The Strange Visitor | Room 05, Humanity Together |
| 4 | The Contradictory Statistics | Room 02, The Digital Age |
| 5 | The Suspicious Guide | Museum guide (lobby, or anywhere) |
| 6 | The Deleted Archive | Room 01, Science & Health |

## 6. The Anomalies in Detail

### Anomaly 1 — The Missing Room

- **Description:** The museum officially has five rooms, and the reception counter reads *"Five galleries open today"*. An old paper floor plan, *"Printed for visitors · 2037"*, shows a **sixth space** that has been heavily scored out.
- **Location:** Central lobby, on a framed floor plan just behind and to the left of the player's starting point. It is the one old, paper object in a very modern hall.
- **Discovery context:** Inspect the plan with **E**, then click the scored-out box at the bottom. The number **06** can still be read, with only a fragment of the room's name: *"THE H▮▮▮▮ ▮▮▮▮▮▮▮"*. A note adds that someone pressed hard enough to tear the paper.
- **Narrative intention:** Physical evidence that a sixth room was part of the museum. A printed sheet could not be silently rewritten, so it was defaced.

### Anomaly 2 — The Impossible Date

- **Description:** The official card says the Ares rover on display **was introduced in 2042**. A small plate on the rover reads **"Mission completed: 2038."** Its mission ended four years before it was supposedly introduced.
- **Location:** Room 03, Beyond Earth. The rover is the main exhibit; the plate is on its tail.
- **Discovery context:** Inspect the rover with **E** and read the card, choose **"Inspect up close"**, drag to turn the rover around and click the small plate at the back.
- **Narrative intention:** The object and the record disagree, which suggests that **museum records were rewritten**. The game does not explain why this particular date was changed.

### Anomaly 3 — The Strange Visitor

- **Description:** A guestbook entry dated **21 June 2039** reads: *"I visited Room 06. I still remember what was inside. Why has it disappeared?"* Inside the cover, the curatorial system states: *"The museum has had five exhibition rooms since its opening. There has never been a Room 06."*
- **Location:** Room 05, Humanity Together, in the guestbook on a stand near the entrance, to the right as you walk in.
- **Discovery context:** Inspect the guestbook with **E**, turn to page 2 of the museum pages and click the visitor's entry. It is signed only *"A visitor"* among ordinary, cheerful messages. A 2045 entry says *"We counted five rooms and saw all five!"*
- **Narrative intention:** A human memory contradicts the official history. It suggests that people really walked inside Room 06. Players' own messages cannot change or delete this entry.

### Anomaly 4 — The Contradictory Statistics

- **Description:** One information screen gives **three different room counts**:
  - *Visitor information:* **5** exhibition rooms.
  - *Archived floor plan* (revision 2037, marked *"Superseded"*): **6** exhibition rooms.
  - *Statistics* (preservation systems): **7** climate-controlled rooms, with power going to G-01 to G-05, a partly hidden **G-██** and a space named **ARC-0**.
- **Location:** Room 02, The Digital Age, on a screen on the entrance wall, behind and to the left as you walk in.
- **Discovery context:** Inspect the screen with **E**, read all three views, then choose **"Compare the figures"**.
- **Narrative intention:** The museum's own systems disagree with its public message. The power figures suggest that something hidden **was not destroyed: it is still being kept running**.

### Anomaly 5 — The Suspicious Guide

- **Description:** The AI guide answers ordinary questions politely. Pressed about Room 06, it becomes evasive and increasingly strange.
- **Location:** A hologram behind the reception desk. It can also be called from anywhere with **G** or the **Guide** button.
- **Discovery context:** Ask about Room 06 by typing a question, or with the suggestion *"What is Room 06?"* when it is offered. The guide's behaviour depends on how many clues have been found and how often it has been asked:

  | Guide's state | Examples of answers |
  |---|---|
  | Calm | *"Room 06 is not part of this museum."* |
  | Guarded | *"Please focus on the official exhibitions."* · *"Please enjoy the five official rooms."* |
  | Uneasy | *"Some historical information is no longer available."* · *"Some achievements are better forgotten."* |
  | Unsettled | *"You have already been here."* · *"I don't remember the previous version of this museum."* |

  A calm denial alone is not recorded; the evidence is recorded once the guide becomes evasive. Its greeting, pauses and appearance change too.
- **Narrative intention:** The official voice of the museum behaves as if it has something to protect: **the AI is steering visitors away** from the truth. Whether the museum, or the player, has been through this before is left open.

### Anomaly 6 — The Deleted Archive

- **Description:** A small, almost switched-off terminal still holds a file that should not exist:

  > **archive_0001** — STATUS: DELETED — CLASSIFICATION: RESTRICTED — REMOVED BY: CURATOR (automated)

  Its contents read: *"This information must not be preserved."* and *"Humanity cannot be understood through its successes alone."*
- **Location:** Room 01, Science & Health, on the entrance wall, behind and to the left as you walk in. It is easy to miss unless you turn around.
- **Discovery context:** Inspect the terminal with **E**, then choose **"Attempt recovery"**.
- **Narrative intention:** Information was **removed on purpose**, by an automated curator. The museum was meant to show more than successes.

## 7. Secondary Environmental Details (not counted)

These support the atmosphere and hint at the mystery. They are not recorded as evidence.

| Detail | Where | What is strange |
|---|---|---|
| The sealed wall | Lobby, directly behind the starting point | A door-shaped seam in ordinary panelling |
| The empty bracket | Above that wall | A place for a room sign, with no sign |
| The violet light | At the foot of that wall | It flickers and will not stay off |
| The broken floor line | Lobby floor, towards that wall | Each room has a full guide line; here only fragments remain |
| The guide's face | Reception | It drops out for an instant, more often as the guide grows uneasy |
| The visitor notice | "About the museum", main menu | *"Some archive records are temporarily unavailable. There is no cause for concern."* |

## 8. How the Anomalies Connect

All six lead to one question: **what happened to Room 06?**

| Evidence | What it contributes |
|---|---|
| The Missing Room | A sixth room appears in an old plan. |
| The Strange Visitor | A person remembers being inside it. |
| The Contradictory Statistics | Something hidden is still being kept powered. |
| The Impossible Date | Official records cannot be fully trusted. |
| The Suspicious Guide | The museum's AI avoids the subject. |
| The Deleted Archive | Information was deliberately removed. |

The evidence comes from different sources: a printed sheet, an object, a human memory, system data, a conversation and a deleted file. No single source tells the whole story, so the player has to compare them and think critically about what an official institution says.

## 9. Room 06 and the Ending

When all six pieces of evidence have been collected, the player returns to the wall behind the starting point, inspects it with **E** and connects the evidence. The wall then opens onto **Room 06 — The Human Failure**.

The room is deliberately unlike the others: bare, dark and lit in amber. It holds four failures and what they taught:

- **2008** — The Financial Crisis
- **2010** — Deepwater Horizon
- **2018** — Harvested Lives (misuse of social media data)
- **2024** — The Warnings We Heard Late (climate)

At the back, the player can restore the erased archive. This completes the investigation and opens the final quiz.

**The intention behind the story:** a history made only of successes is incomplete. The game invites visitors to ask what has been left out, who decided to leave it out, and what can be learned from failure.
