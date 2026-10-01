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
      { Icon: SiWix, name: 'Wix Studio', line: 'Custom sites and CMS pages' },
      { Icon: SiMake, name: 'Make', line: 'Automations in production' },
      { Icon: BsChatDots, name: 'UChat', line: 'WhatsApp messaging flows' },
      { Icon: SiNotion, name: 'Notion', line: 'Databases for automations' }
    ]
  },
  {
    heading: 'AI',
    tools: [
      { Icon: SiClaudecode, name: 'Claude Code', line: 'AI-augmented development' },
      { Icon: BsStars, name: 'LLMs', line: 'ChatGPT, Gemini and Claude' },
      { Icon: SiPython, name: 'Python', line: 'Data work via Claude Code' },
      { Icon: BsUiChecks, name: 'Playwright', line: 'Automated browser checks' }
    ]
  },
  {
    heading: 'Web',
    tools: [
      { Icon: SiReact, name: 'React', line: 'The front end of this site' },
      { Icon: SiHtml5, name: 'HTML', line: 'Semantic, accessible markup' },
      { Icon: SiCss, name: 'CSS', line: 'Responsive, custom layouts' },
      { Icon: SiJavascript, name: 'JavaScript', line: 'Velo code, interactivity' }
    ]
  },
  {
    heading: 'Tools',
    tools: [
      { Icon: SiGit, name: 'Git', line: 'Version control for code' },
      { Icon: SiGithub, name: 'GitHub', line: 'Code hosting, site deploys' },
      { Icon: SiFigma, name: 'Figma', line: 'Designs turned into sites' },
      { Icon: FaDatabase, name: 'SQL', line: 'Querying data for analysis' }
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
