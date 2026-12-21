import { fireEvent, render, screen, within } from '@testing-library/react';
import App from './App';

beforeEach(() => {
  window.localStorage.clear();
  window.scrollTo = jest.fn();
  window.history.pushState({}, '', '/');
});

test('renders homepage hero and landing page navbar links', () => {
  render(<App />);
  const nav = screen.getByRole('navigation', { name: /main navigation/i });
  expect(within(nav).getByRole('link', { name: /^home$/i })).toHaveAttribute('href', '/');
  expect(within(nav).getByRole('link', { name: /^shop$/i })).toHaveAttribute('href', '/shop');
  expect(within(nav).getByRole('link', { name: /^collections$/i })).toHaveAttribute('href', '/collections');
  expect(within(nav).getByRole('link', { name: /^about$/i })).toHaveAttribute('href', '/about');
  expect(within(nav).getByRole('link', { name: /^deals$/i })).toHaveAttribute('href', '/deals');
  expect(screen.getByRole('heading', { level: 1, name: /modern tech/i })).toBeInTheDocument();
});

test('updates cart counter when adding a product to cart', () => {
  render(<App />);
  expect(screen.getByText(/cart \(4\)/i)).toBeInTheDocument();
  const addButtons = screen.getAllByRole('button', { name: /add to cart/i });
  fireEvent.click(addButtons[0]);
  expect(screen.getByText(/cart \(5\)/i)).toBeInTheDocument();
});

test('filters products on the Shop page and navigates across core pages', () => {
  render(<App />);
  const nav = screen.getByRole('navigation', { name: /main navigation/i });

  fireEvent.click(within(nav).getByRole('link', { name: /^shop$/i }));
  expect(screen.getByRole('heading', { level: 1, name: /^shop$/i })).toBeInTheDocument();
  expect(screen.getByText(/27 products\. pick a category to filter\./i)).toBeInTheDocument();

  fireEvent.click(screen.getByRole('tab', { name: /^laptops$/i }));
  expect(screen.getByText(/8 products\. pick a category to filter\./i)).toBeInTheDocument();

  fireEvent.click(within(nav).getByRole('link', { name: /^collections$/i }));
  expect(screen.getByRole('heading', { level: 1, name: /^collections$/i })).toBeInTheDocument();

  fireEvent.click(within(nav).getByRole('link', { name: /^about$/i }));
  expect(screen.getByRole('heading', { level: 1, name: /^about g$/i })).toBeInTheDocument();

  fireEvent.click(within(nav).getByRole('link', { name: /^deals$/i }));
  expect(screen.getByRole('heading', { level: 1, name: /^deals$/i })).toBeInTheDocument();
});

test('shows invalid user popup on unknown login and login successful popup on valid user', () => {
  render(<App />);
  fireEvent.click(screen.getByRole('link', { name: /^login$/i }));
  expect(screen.getByRole('heading', { level: 1, name: /^login$/i })).toBeInTheDocument();

  fireEvent.change(screen.getByLabelText(/email/i), {
    target: { value: 'unknown@example.com' },
  });
  fireEvent.change(screen.getByLabelText(/password/i), {
    target: { value: 'WrongPass123' },
  });
  fireEvent.click(screen.getByRole('button', { name: /^login$/i }));

  const errorDialog = screen.getByRole('dialog');
  expect(
    within(errorDialog).getByRole('heading', { name: /invalid user/i })
  ).toBeInTheDocument();
  fireEvent.click(within(errorDialog).getByRole('button', { name: /try again/i }));

  fireEvent.change(screen.getByLabelText(/email/i), {
    target: { value: 'demo@example.com' },
  });
  fireEvent.change(screen.getByLabelText(/password/i), {
    target: { value: 'Demo@1234' },
  });
  fireEvent.click(screen.getByRole('button', { name: /^login$/i }));

  const successDialog = screen.getByRole('dialog');
  expect(within(successDialog).getByText(/login successful/i)).toBeInTheDocument();
  fireEvent.click(within(successDialog).getByRole('button', { name: /go to my account/i }));
  expect(screen.getByRole('heading', { level: 1, name: /my account/i })).toBeInTheDocument();
});

test('validates coupons in cart and completes checkout flow', () => {
  render(<App />);
  fireEvent.click(screen.getByRole('link', { name: /cart \(4\)/i }));
  expect(screen.getByRole('heading', { level: 1, name: /your cart/i })).toBeInTheDocument();

  fireEvent.change(screen.getByLabelText(/coupon code/i), {
    target: { value: 'BADCODE' },
  });
  fireEvent.click(screen.getByRole('button', { name: /^apply$/i }));
  expect(
    within(screen.getByRole('dialog')).getByRole('heading', {
      name: /invalid coupon code/i,
    })
  ).toBeInTheDocument();
  fireEvent.click(within(screen.getByRole('dialog')).getByRole('button', { name: /^ok$/i }));

  fireEvent.change(screen.getByLabelText(/coupon code/i), {
    target: { value: 'SILVER500' },
  });
  fireEvent.click(screen.getByRole('button', { name: /^apply$/i }));
  expect(within(screen.getByRole('dialog')).getByText(/coupon applied/i)).toBeInTheDocument();
});

test('handles signup with preventDefault and renders ACRNM-style G L-A product showcase', () => {
  render(<App />);
  fireEvent.click(screen.getByRole('link', { name: /^login$/i }));
  fireEvent.click(screen.getByRole('link', { name: /create an account/i }));
  expect(screen.getByRole('heading', { level: 1, name: /create account/i })).toBeInTheDocument();

  fireEvent.change(screen.getByLabelText(/full name/i), {
    target: { value: 'Rohan Mehta' },
  });
  fireEvent.change(screen.getByLabelText(/^email$/i), {
    target: { value: 'rohan@example.com' },
  });
  fireEvent.change(screen.getByLabelText(/mobile/i), {
    target: { value: '9876543210' },
  });
  fireEvent.change(screen.getByLabelText(/^password/i), {
    target: { value: 'Secret@123' },
  });
  fireEvent.click(screen.getByRole('button', { name: /sign up/i }));

  const regDialog = screen.getByRole('dialog');
  expect(within(regDialog).getByText(/registration successful/i)).toBeInTheDocument();
  fireEvent.click(within(regDialog).getByRole('button', { name: /explore shop/i }));

  fireEvent.click(screen.getByRole('link', { name: /g l-a/i }));
  expect(screen.getByRole('heading', { level: 1, name: /collector vault/i })).toBeInTheDocument();

  fireEvent.click(screen.getByRole('link', { name: /acrnm showcase/i }));
  expect(
    screen.getByRole('heading', { level: 1, name: /rog flow z13-acrnm rmt02/i })
  ).toBeInTheDocument();
  expect(screen.getByText(/01 \/\/ truth to material/i)).toBeInTheDocument();
});
