import { render, screen, fireEvent, within } from '@testing-library/react';
import App from './App';

describe('App shell', () => {
  test('renders the site heading', () => {
    render(<App />);
    expect(
      screen.getByRole('heading', { name: /Hernán Cifalá \| Developer/i })
    ).toBeInTheDocument();
  });

  test('renders the sections the navigation anchors point to', () => {
    const { container } = render(<App />);
    // The site has no router: navigation is anchors, so these ids are the contract.
    ['about', 'growth', 'contact', 'projects'].forEach((id) => {
      expect(container.querySelector(`#${id}`)).toBeInTheDocument();
    });
  });

  test('exposes a single main landmark', () => {
    render(<App />);
    expect(screen.getByRole('main')).toBeInTheDocument();
  });
});

describe('Education credentials', () => {
  const badgeName = /Wix Velo Certification\. Wix, 2024\. Open details/i;

  test('renders one badge per credential', () => {
    render(<App />);
    const track = screen.getByRole('list', { name: 'Certifications' });
    expect(within(track).getAllByRole('button')).toHaveLength(9);
  });

  test('has no category menu', () => {
    const { container } = render(<App />);
    expect(container.querySelector('.category-menu')).not.toBeInTheDocument();
  });

  test('the automatic carousel can be paused and resumed', () => {
    render(<App />);
    // WCAG 2.2.2 is level A: anything that moves on its own needs a pause.
    const toggle = screen.getByRole('button', { name: /Pause the certifications carousel/i });
    fireEvent.click(toggle);
    expect(
      screen.getByRole('button', { name: /Resume the certifications carousel/i })
    ).toBeInTheDocument();
  });

  test('opens the certificate in a labelled dialog and returns focus on close', () => {
    render(<App />);
    const badge = screen.getByRole('button', { name: badgeName });
    fireEvent.click(badge);

    const dialog = screen.getByRole('dialog');
    expect(within(dialog).getByRole('heading', { name: 'Wix Velo Certification' })).toBeInTheDocument();
    expect(within(dialog).getByAltText('Wix Velo Certification certificate')).toBeInTheDocument();

    fireEvent.keyDown(document, { key: 'Escape' });
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(badge).toHaveFocus();
  });

  test('a credential with no recorded year does not show one', () => {
    render(<App />);
    // Only ChatGPT Prompt Engineering has no date on the certificate itself, so
    // the badge leaves the lower arc out and the dialog shows the issuer alone
    // instead of printing a year nobody measured. The other eight carry the year
    // printed on their certificate.
    const badge = screen.getByRole('button', {
      name: /^ChatGPT Prompt Engineering for Developers\. DeepLearning\.AI\. Open details$/i
    });
    fireEvent.click(badge);
    expect(within(screen.getByRole('dialog')).getByText('DeepLearning.AI')).toBeInTheDocument();
  });

  test('the official issuer badge is shown only where one exists', () => {
    render(<App />);
    // Wix Velo has one; Codo a Codo does not. The badge belongs inside the
    // dialog, where the issuer's logo is permitted use.
    fireEvent.click(screen.getByRole('button', { name: /Wix Velo Certification\. Wix, 2024/i }));
    expect(
      within(screen.getByRole('dialog')).getByAltText(/Wix official badge for Wix Velo Certification/i)
    ).toBeInTheDocument();
    fireEvent.keyDown(document, { key: 'Escape' });

    fireEvent.click(screen.getByRole('button', { name: /Codo a Codo\. GCBA, 2024/i }));
    expect(
      within(screen.getByRole('dialog')).queryByAltText(/official badge/i)
    ).not.toBeInTheDocument();
  });
});

describe('Projects modal', () => {
  const openFirstModal = () => {
    render(<App />);
    fireEvent.click(
      screen.getByRole('button', { name: /Read more about Portfolio/i })
    );
    return screen.getByRole('dialog');
  };

  test('is not rendered until a project is opened', () => {
    render(<App />);
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  test('opens as a labelled modal dialog', () => {
    const dialog = openFirstModal();
    expect(dialog).toHaveAttribute('aria-modal', 'true');
    // The accessible name comes from the title, not from a hardcoded string.
    expect(within(dialog).getByRole('heading', { name: 'Portfolio' })).toBeInTheDocument();
  });

  test('closes on Escape', () => {
    openFirstModal();
    fireEvent.keyDown(document, { key: 'Escape' });
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  test('closes with the Close button', () => {
    const dialog = openFirstModal();
    fireEvent.click(within(dialog).getByRole('button', { name: /close/i }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  test('locks background scrolling while open and restores it on close', () => {
    openFirstModal();
    expect(document.body.style.overflow).toBe('hidden');
    fireEvent.keyDown(document, { key: 'Escape' });
    expect(document.body.style.overflow).not.toBe('hidden');
  });

  test('returns focus to the button that opened it', () => {
    render(<App />);
    const trigger = screen.getByRole('button', { name: /Read more about Portfolio/i });
    fireEvent.click(trigger);
    fireEvent.keyDown(document, { key: 'Escape' });
    expect(trigger).toHaveFocus();
  });

  test('each project card has a distinguishable trigger', () => {
    render(<App />);
    ['Portfolio', 'Legacy Portfolio', 'Sales Conversion Optimization'].forEach((title) => {
      expect(
        screen.getByRole('button', { name: `Read more about ${title}` })
      ).toBeInTheDocument();
    });
  });
});
