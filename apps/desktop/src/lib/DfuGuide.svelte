<script lang="ts">
  // Step-by-step DFU guide per Mac family (Apple's published key sequences),
  // with the cable and port advice that trips people up most.
  import { t } from "./i18n.svelte";

  type Family = "t2" | "as-laptop" | "desktop";
  let { identifier = "", name = "" }: { identifier?: string | null; name?: string | null } = $props();

  function guess(id: string, nm: string): Family {
    const n = nm.toLowerCase();
    if (/imac|mac mini|mac studio|mac pro/.test(n) && !/macbook/.test(n)) return "desktop";
    if (id.startsWith("iBridge")) return "t2";
    if (/macbook/.test(n) || /^Mac\d/.test(id)) return "as-laptop";
    return "t2";
  }

  let picked = $state<Family | null>(null);
  let family = $derived(picked ?? guess(identifier ?? "", name ?? ""));

  const FAMILIES: { id: Family; label: string; sub: string }[] = [
    { id: "t2", label: "Intel MacBook with T2", sub: "MacBook Pro / Air 2018–2020" },
    { id: "as-laptop", label: "MacBook with Apple silicon", sub: "M1, M2, M3, M4…" },
    { id: "desktop", label: "Desktop Mac", sub: "Mac mini, Mac Studio, iMac, Mac Pro" },
  ];

  const PORT: Record<Family, string> = {
    t2: "Left side, the port closest to you (front-left), away from the hinge.",
    "as-laptop":
      "Left side, the port closest to the hinge (next to MagSafe on 14\"/16\"). On a MacBook Air from 2025 or later and a 14\" MacBook Pro with M4 or later (not Pro/Max), it's the left port closest to you.",
    desktop: "Mac mini / Mac Studio: the USB-C port closest to the power button. iMac: the port closest to the edge.",
  };

  const STEPS: Record<Family, string[]> = {
    t2: [
      "Hold the power (Touch ID) button for up to 10 seconds until the Mac turns off. If it turns on instead, repeat.",
      "Press and release the power button, then immediately hold Left Control + Left Option + Right Shift + power together.",
      "Keep holding all four for about 3 seconds, then release everything. The screen stays black: that's normal.",
      "This window should change from Recovery to DFU. If it still says Recovery, repeat with less delay between the press-and-release and the four-key hold.",
    ],
    "as-laptop": [
      "Hold the power (Touch ID) button for up to 10 seconds until the Mac turns off. If it turns on instead, repeat.",
      "Press and release the power button, then immediately hold Left Control + Left Option + Right Shift + power together.",
      "Keep holding all four for about 10 seconds, then release the three keys but keep holding power.",
      "Keep holding power for up to 10 more seconds, until this window shows DFU. The screen stays black: that's normal.",
    ],
    desktop: [
      "Unplug the Mac from power.",
      "Press and hold the power button.",
      "Keep holding it while you plug the Mac back into power, and for up to 10 more seconds, until this window shows DFU.",
    ],
  };
</script>

<div class="guide">
  <div class="ghead">{t("How to put your Mac into DFU mode")}</div>

  <div class="fams" role="tablist">
    {#each FAMILIES as f}
      <button class="fam" class:on={family === f.id} role="tab" aria-selected={family === f.id} onclick={() => (picked = f.id)}>
        <span class="flabel">{t(f.label)}</span>
        <span class="fsub">{t(f.sub)}</span>
      </button>
    {/each}
  </div>

  <div class="prereq">
    <div class="pitem"><b>{t("Cable")}</b> {t("Use an original Apple USB-C cable (or an Apple-certified one) that carries data and charging. Charge-only cables don't work, and Apple advises against Thunderbolt 3 cables for this.")}</div>
    <div class="pitem"><b>{t("Port")}</b> {t(PORT[family])}</div>
    {#if family !== "desktop"}
      <div class="pitem"><b>{t("Power")}</b> {t("If the battery is fully drained, charge it first with a USB-C PD charger (60 W or more) in another port.")}</div>
    {/if}
  </div>

  <ol class="gsteps">
    {#each STEPS[family] as s, i (family + i)}
      <li><span class="num">{i + 1}</span><span>{t(s)}</span></li>
    {/each}
  </ol>

  <div class="after">{t("Once it shows DFU: try Revive first (keeps your data). If that fails, put it back in DFU and use Erase & restore.")}</div>
</div>

<style>
  .guide {
    border: 1px solid var(--line);
    border-radius: 10px;
    background: var(--raise);
    padding: 16px 18px;
    margin-top: 14px;
    text-align: left;
    max-width: 640px;
  }
  .ghead {
    font-weight: 600;
    font-size: 15px;
    color: var(--ink);
    margin-bottom: 12px;
  }
  .fams {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 8px;
    margin-bottom: 14px;
  }
  .fam {
    display: flex;
    flex-direction: column;
    gap: 2px;
    text-align: left;
    padding: 9px 11px;
    border-radius: 8px;
    border: 1px solid var(--line2);
    background: transparent;
    color: var(--mut);
    cursor: pointer;
    font: inherit;
  }
  .fam.on {
    border-color: var(--ink);
    color: var(--ink);
    background: var(--accsoft);
  }
  .flabel {
    font-size: 12.5px;
    font-weight: 600;
  }
  .fsub {
    font-size: 11.5px;
    color: var(--fnt);
  }
  .prereq {
    display: grid;
    gap: 6px;
    font-size: 13px;
    color: var(--ink2);
    margin-bottom: 12px;
  }
  .pitem b {
    color: var(--ink);
    margin-right: 6px;
  }
  .gsteps {
    list-style: none;
    margin: 0;
    padding: 0;
    display: grid;
    gap: 8px;
  }
  .gsteps li {
    display: grid;
    grid-template-columns: 22px minmax(0, 1fr);
    gap: 10px;
    font-size: 13.5px;
    color: var(--ink);
    line-height: 1.45;
  }
  .num {
    width: 22px;
    height: 22px;
    border-radius: 50%;
    background: var(--ink);
    color: var(--page);
    font-size: 12px;
    font-weight: 700;
    display: grid;
    place-items: center;
  }
  .after {
    margin-top: 12px;
    font-size: 12.5px;
    color: var(--mut);
  }
  @media (max-width: 620px) {
    .fams {
      grid-template-columns: minmax(0, 1fr);
    }
  }
</style>
