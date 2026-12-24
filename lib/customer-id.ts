const CUSTOMER_ID_STORAGE_KEY = "apna-cafe-customer-id";
const CUSTOMER_ID_PATTERN = /^CUST-[A-F0-9]{16}$/;

export function getOrCreateCustomerId() {
  if (typeof window === "undefined") return null;

  try {
    const savedCustomerId = window.localStorage.getItem(CUSTOMER_ID_STORAGE_KEY);
    if (savedCustomerId && CUSTOMER_ID_PATTERN.test(savedCustomerId)) {
      return savedCustomerId;
    }
  } catch {
    // Continue with a session-only ID when browser storage is unavailable.
  }

  const randomBytes = new Uint8Array(8);
  if (globalThis.crypto?.getRandomValues) {
    globalThis.crypto.getRandomValues(randomBytes);
  } else {
    for (let index = 0; index < randomBytes.length; index += 1) {
      randomBytes[index] = Math.floor(Math.random() * 256);
    }
  }

  const customerId = `CUST-${Array.from(randomBytes, (byte) => byte.toString(16).padStart(2, "0")).join("").toUpperCase()}`;

  try {
    window.localStorage.setItem(CUSTOMER_ID_STORAGE_KEY, customerId);
  } catch {
    // The ID still identifies orders placed during this page session.
  }

  return customerId;
}
