# Media Swap Guide — One Nine Rezo & Nandana

Drop final site footage and photography from **Shiva** into `public/media/nandana/` using the exact filenames below. Existing files in `public/media/nandana/` are currently pre-populated with clean architectural renders so every page renders with zero broken slots.

## 1. Photography & Video Slots (`public/media/nandana/`)

| Filename | Where Used | Recommended Aspect Ratio & Resolution | Notes |
|---|---|---|---|
| `hero-entrance.jpg` | `/nandana` Hero & `/` Nandana Spotlight | `16:9` (`1920×1080` or `2560×1440`) | Entrance arch, boulevard avenue, or wide drone aerial |
| `single-plot-1000-concept.jpg` | `/nandana` 1,000 sq. yd. Concept (`90' × 100'`) | `16:10` (`1600×1000`) | **Must show single-plot house + ~85% open green plantation** (never gridded plot layout) |
| `garden-kitchen.jpg` | `/nandana` Landscape & Garden Kitchen | `4:3` (`1200×900`) | Real orchard, kitchen garden beds, or Kadamba avenue |
| `clubhouse-aerial.jpg` | `/nandana` Clubhouse & Pool Gallery | `16:9` (`1600×900`) | 10,000–11,860 sq. ft. Clubhouse & pool |
| `plunge-pool.jpg` | `/nandana` Biophilic Plunge Pool | `16:9` (`1600×900`) | Private courtyard plunge pool |
| `sports-courts.jpg` | `/nandana` Outdoor Sports & Nature | `4:3` (`1200×900`) | Box cricket, pickleball, tennis, or orchard trail |
| `open-dining.jpg` | `/nandana` Open Dining & Banquet | `4:3` (`1200×900`) | Evening dining / banquet lawn |
| `west-villa.jpg` | `/nandana` West-Facing 3BHK Villa (`2,194.5 sft`) | `16:10` (`1600×1000`) | Exterior render or completed model cottage |
| `east-villa.jpg` | `/nandana` East-Facing 3BHK Villa (`2,186.9 sft`) | `16:10` (`1600×1000`) | Exterior render or completed model cottage |
| `canopy-house.jpg` | `/nandana` Canopy House (`~3,000 sft`) | `16:10` (`1600×1000`) | Canopy House elevation |
| `west-plan.jpg` | `/nandana` West-Facing 3BHK Floor Plan | `4:3` (`1200×900`) | Clean floor plan diagram |
| `east-plan.jpg` | `/nandana` East-Facing 3BHK Floor Plan | `4:3` (`1200×900`) | Clean floor plan diagram |

## 2. Explainer Film (YouTube Embed)

Set the environment variable in `.env.local` / Vercel to swap the YouTube explainer video across both the `/` Homepage Spotlight **"Watch Film"** modal and `/nandana` **"Play Explainer Film"** modal:

```env
NEXT_PUBLIC_NANDANA_FILM_URL=https://www.youtube.com/watch?v=YOUR_VIDEO_ID
```

If left unset, the modal displays a clean video-ready preview state with a direct WhatsApp walkthrough option.
