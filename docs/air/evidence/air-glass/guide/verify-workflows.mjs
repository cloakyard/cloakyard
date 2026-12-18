import assert from "node:assert/strict";

// Exercise the isolated, offline frames that ship inside the component guide.
export async function verifyWorkflows(open) {
  for (const [w, h] of [
    [320, 568],
    [390, 844],
    [820, 1112],
    [1280, 800],
    [1440, 900],
  ]) {
    for (const theme of ["light", "dark"]) {
      const page = await open(w, h, theme, {
        reducedMotion: theme === "dark" ? "reduce" : "no-preference",
      });
      for (const id of ["writing", "drawing", "search", "privacy", "update"]) {
        await page.locator("#index a[href='#" + id + "/1']").evaluate((a) => a.click());
        await page.click("#launch");
        const frame = page.frameLocator("#demo iframe");
        const find = (s) => frame.locator(s);
        await find('body[data-flow="' + id + '"] .flow h1').waitFor();
        for (const size of [200, 100]) {
          const problems = await find("body").evaluate((body, z) => {
            document.documentElement.style.fontSize = z + "%";
            const bad = [...document.querySelectorAll(".flow button,.flow input")]
              .filter((el) => {
                if (!el.getClientRects().length) return false;
                const box = el.getBoundingClientRect();
                return (
                  box.left < -1 ||
                  box.right > innerWidth + 1 ||
                  box.height < (matchMedia("(any-pointer:coarse)").matches ? 44 : 40) - 0.5
                );
              })
              .map((el) => el.id || el.textContent);
            if (body.scrollWidth > innerWidth + 1) bad.push("overflow");
            return bad;
          }, size);
          assert.deepEqual(problems, [], [id, w, theme, size, JSON.stringify(problems)].join(" "));
        }
        if (id === "writing") {
          await find("#copy").evaluate((el) => {
            const range = new Range();
            range.setStart(el.firstChild, 9);
            range.setEnd(el.firstChild, 16);
            getSelection().removeAllRanges();
            getSelection().addRange(range);
          });
          await find("#editLink").click();
          await find("#address").fill("https://example.com");
          await find("#address").press("Escape");
          assert.equal(await find("#copy").evaluate(() => getSelection().toString()), "eastern");
          assert(await find("#undo").isDisabled());
          await find("#editLink").click();
          await find("#address").fill("javascript:void(0)");
          await find("#address").press("Enter");
          assert.equal(await find("#copy a").count(), 0);
          await find("#address").fill("https://example.com");
          await find("#address").press("Enter");
          assert.equal(await find("#copy a").textContent(), "eastern");
          await find("#undo").click();
          assert.equal(await find("#copy a").count(), 0);
        }
        if (id === "drawing") {
          await find("#ink").scrollIntoViewIfNeeded();
          const rect = await find("#ink").boundingBox();
          await page.mouse.move(rect.x + 12, rect.y + 16);
          await page.mouse.down();
          await page.mouse.move(rect.x + 60, rect.y + 24, { steps: 3 });
          await page.mouse.up();
          const ink = await find("#ink").innerHTML();
          assert((await find("#ink path").count()) > 1);
          await find("#erase").click();
          assert(await find("#download").isDisabled());
          await find("#undo").click();
          assert.equal(await find("#ink").innerHTML(), ink);
          const [file] = await Promise.all([
            page.waitForEvent("download"),
            find("#download").click(),
          ]);
          const bytes = [];
          for await (const chunk of await file.createReadStream()) bytes.push(chunk);
          const svg = Buffer.concat(bytes).toString();
          assert.match(svg, /viewBox="0 0 320 136"/);
          assert.doesNotMatch(svg, /style=|rect|shadow|<image|<script|<foreignObject/);
          assert.equal(svg.match(/<path/g).length, await find("#ink path").count());
          await file.delete();
        }
        if (id === "search") {
          const fieldTop = () =>
            find("#query").evaluate((el) => el.getBoundingClientRect().top + scrollY);
          const beforeSearch = await fieldTop();
          await find("#query").fill("zz");
          await find("#templates[aria-busy=false]").waitFor({ state: "attached" });
          assert.equal(await find("#templates button").count(), 0);
          assert.equal(await fieldTop(), beforeSearch, "Search field moved with results");
          await find("#query").fill("ced");
          await find("#clear").click();
          await page.waitForTimeout(300);
          assert.equal(await find("#templates button").count(), 3);
          assert(await find("#query").evaluate((el) => el === document.activeElement));
          await find("#templates button").last().click();
          assert.equal(await find("#chosen").textContent(), "Atlas");
          await find("#applyTemplate").click();
          assert.equal(await find("#chosen").textContent(), "Sierra");
        }
        if (id === "privacy") {
          await find("#decline").click();
          await find("#draft").fill("My caption");
          await find("#reconsider").click();
          await find("#accept").click();
          await find("#accept:enabled").waitFor();
          assert.equal(await find("#accept").textContent(), "Retry");
          await find("#accept").click();
          await find("#consent").waitFor({ state: "hidden" });
          assert.equal(await find("#draft").inputValue(), "My caption");
        }
        if (id === "update") {
          await find("#draft").fill("Changes");
          await find("#reviewUpdate").click();
          await find("#upgrade[open] #later:focus").waitFor();
          assert(
            await find("#later").evaluate((button) => {
              const surface = button.closest("[data-air-surface]").getBoundingClientRect();
              const rect = button.getBoundingClientRect();
              return Math.abs(surface.right - rect.right - (rect.top - surface.top)) < 1;
            }),
          );
          assert(await find("#updateNow").isDisabled());
          await find("#later").press("Escape");
          await find("#upgrade").waitFor({ state: "hidden" });
          await find("#reviewUpdate:focus").waitFor();
          assert.equal(await find("#draft").inputValue(), "Changes");
          await find("#reviewUpdate").click();
          await find("#later").click();
          await find("#upgrade").waitFor({ state: "hidden" });
          await find("#save").click();
          await find("#reviewUpdate").click();
          assert(await find("#updateNow").isEnabled());
          await find("#updateNow").click();
          await find("#upgrade").waitFor({ state: "hidden" });
          await find("#draft:focus").waitFor();
          assert.equal(await find("#draft").inputValue(), "Changes");
          assert(await find("#reviewUpdate").isHidden());
        }
        await page.click("#return");
        await page.locator("#demo iframe").waitFor({ state: "detached" });
        assert(await page.locator("#launch").evaluate((el) => el === document.activeElement));
      }
      await page.close();
      console.log("Checked five working studies", w, h, theme);
    }
  }
}
