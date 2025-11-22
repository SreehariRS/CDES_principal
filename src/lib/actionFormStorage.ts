export type ActionFormState = {
    staffId: string;
    comments: string;
};

const STORAGE_KEY = "actionSidebarFormState";

const defaultState: ActionFormState = {
    staffId: "",
    comments: "",
};

const isBrowser = () => typeof window !== "undefined";

export function loadActionFormState(): ActionFormState {
    if (!isBrowser()) {
        return defaultState;
    }

    try {
        const raw = window.sessionStorage.getItem(STORAGE_KEY);
        if (!raw) {
            return defaultState;
        }
        const parsed = JSON.parse(raw) as Partial<ActionFormState>;
        return {
            staffId: parsed.staffId ?? "",
            comments: parsed.comments ?? "",
        };
    } catch {
        return defaultState;
    }
}

export function saveActionFormState(update: Partial<ActionFormState>): void {
    if (!isBrowser()) {
        return;
    }

    const current = loadActionFormState();
    const next: ActionFormState = {
        staffId: update.staffId ?? current.staffId,
        comments: update.comments ?? current.comments,
    };

    try {
        window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
        // Ignore write errors (e.g., private mode)
    }
}

export function clearActionFormState(): void {
    if (!isBrowser()) {
        return;
    }

    try {
        window.sessionStorage.removeItem(STORAGE_KEY);
    } catch {
        // Ignore storage errors
    }
}

