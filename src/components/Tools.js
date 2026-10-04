import React from "react";
// Every brand mark comes from Simple Icons, which ships each brand's official
// SVG, so the logos stay current. Three entries have no mark in the library
// and take a neutral glyph rather than someone else's logo: UChat, Playwright,
// and LLMs, which covers several brands at once and has no mark of its own.
import {
  SiWix, SiMake, SiNotion, SiClaudecode, SiPython, SiReact, SiHtml5, SiCss,
  SiJavascript, SiGit, SiGithub, SiFigma } from "react-icons/si";
import { BsChatDots, BsStars, BsUiChecks } from "react-icons/bs";
import { FaDatabase } from "react-icons/fa";

// Name and line are both visible text: nothing is left to a hover tooltip,
// which keyboard, touch and screen reader users never get. The icon is
// decoration. A tool without a line shows its name only.
const groups = [
  {
    heading: 'LowCode',
    tools: [
      { Icon: SiWix, name: 'Wix Studio', line: 'Sites built end to end, with the CMS and Velo code' },
      { Icon: SiMake, name: 'Make', line: 'Integrations across Notion, Google Sheets and APIs' },
      { Icon: BsChatDots, name: 'UChat', line: 'WhatsApp templates and Slack alerts for errors' },
      { Icon: SiNotion, name: 'Notion', line: 'Databases that automations read from and write to' }
    ]
  },
  {
    heading: 'AI',
    tools: [
      { Icon: SiClaudecode, name: 'Claude Code', line: 'Internal tools, quality checks and site pipelines' },
      { Icon: BsStars, name: 'LLMs', line: 'ChatGPT, Gemini, Claude: automations and daily tasks' },
      { Icon: SiPython, name: 'Python', line: 'Data scripts, written and run through Claude Code' },
      { Icon: BsUiChecks, name: 'Playwright', line: 'Style extraction and visual verification of sites' }
    ]
  },
  {
    heading: 'Web',
    tools: [
      { Icon: SiReact, name: 'React', line: 'Component-based UIs, starting with this portfolio' },
      { Icon: SiHtml5, name: 'HTML', line: 'Semantic, accessible markup, audited against WCAG' },
      { Icon: SiCss, name: 'CSS', line: "Custom styling beyond Wix's built-in design limits" },
      { Icon: SiJavascript, name: 'JavaScript', line: 'Velo code: custom logic, CMS queries and API calls' }
    ]
  },
  {
    heading: 'Tools',
    tools: [
      { Icon: SiGit, name: 'Git', line: 'Version control for code, tooling and documentation' },
      { Icon: SiGithub, name: 'GitHub', line: 'Repositories, public archives and static deploys' },
      { Icon: SiFigma, name: 'Figma', line: 'Designs turned into pages, three breakpoints each' },
      { Icon: FaDatabase, name: 'SQL', line: 'Querying datasets, as in the ad campaign case study' }
    ]
  }
];

const Tools = () => {
  return (
    <section className="tools">
      <h2>Stack</h2>
      <div className="tools-grid">
        {groups.map((group) => (
          <div key={group.heading} className="tools-column">
            <h3>{group.heading}</h3>
            {/* role="list" because list-style: none makes Safari stop announcing
                a <ul> as a list. */}
            <ul className="tool-list" role="list">
              {group.tools.map(({ Icon, name, line }) => (
                <li key={name} className="tool-item">
                  <Icon aria-hidden="true" focusable="false" />
                  <div>
                    <span className="tool-name">{name}</span>
                    {line && <p className="tool-line">{line}</p>}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Tools;
