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
import { useLanguage } from "../i18n";

// Name and line are both visible text: nothing is left to a hover tooltip,
// which keyboard, touch and screen reader users never get. The icon is
// decoration. Tool names are the same in every language; group headings and
// lines live in the dictionaries under these ids. A tool without a line shows
// its name only.
const groups = [
  {
    id: 'lowCode',
    tools: [
      { id: 'wixStudio', Icon: SiWix, name: 'Wix Studio' },
      { id: 'make', Icon: SiMake, name: 'Make' },
      { id: 'uchat', Icon: BsChatDots, name: 'UChat' },
      { id: 'notionDb', Icon: SiNotion, name: 'Notion' }
    ]
  },
  {
    id: 'ai',
    tools: [
      { id: 'claudeCode', Icon: SiClaudecode, name: 'Claude Code' },
      { id: 'llms', Icon: BsStars, name: 'LLMs' },
      { id: 'python', Icon: SiPython, name: 'Python' },
      { id: 'playwright', Icon: BsUiChecks, name: 'Playwright' }
    ]
  },
  {
    id: 'web',
    tools: [
      { id: 'react', Icon: SiReact, name: 'React' },
      { id: 'html', Icon: SiHtml5, name: 'HTML' },
      { id: 'css', Icon: SiCss, name: 'CSS' },
      { id: 'javascript', Icon: SiJavascript, name: 'JavaScript' }
    ]
  },
  {
    id: 'tools',
    tools: [
      { id: 'git', Icon: SiGit, name: 'Git' },
      { id: 'github', Icon: SiGithub, name: 'GitHub' },
      { id: 'figma', Icon: SiFigma, name: 'Figma' },
      { id: 'sql', Icon: FaDatabase, name: 'SQL' }
    ]
  }
];

const Tools = () => {
  const { t } = useLanguage();
  return (
    <section className="tools">
      <h2>{t.tools.heading}</h2>
      <div className="tools-grid">
        {groups.map((group) => (
          <div key={group.id} className="tools-column">
            <h3>{t.tools.groups[group.id]}</h3>
            {/* role="list" because list-style: none makes Safari stop announcing
                a <ul> as a list. */}
            {/* eslint-disable-next-line jsx-a11y/no-redundant-roles */}
            <ul className="tool-list" role="list">
              {group.tools.map(({ id, Icon, name }) => (
                <li key={id} className="tool-item">
                  <Icon aria-hidden="true" focusable="false" />
                  <div>
                    <span className="tool-name">{name}</span>
                    {t.tools.lines[id] && <p className="tool-line">{t.tools.lines[id]}</p>}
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
