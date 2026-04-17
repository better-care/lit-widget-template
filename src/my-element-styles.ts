import { css } from 'lit';

export const myElementStyles = css`
    :host {
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        body {
            font-family: system-ui, -apple-system, sans-serif;
            background: #f5f5f5;
            display: flex;
            align-items: center;
            justify-content: center;
            min-height: 100vh;
            padding: 2rem;
        }

        .person-banner {
            background: #ffffff;
            border: 0.5px solid rgba(0, 0, 0, 0.12);
            border-radius: 12px;
            padding: 1rem 1.25rem;
            display: flex;
            align-items: center;
            gap: 16px;
            max-width: 480px;
            width: 100%;
        }

        .avatar {
            width: 52px;
            height: 52px;
            border-radius: 50%;
            background: #e6f1fb;
            display: flex;
            align-items: center;
            justify-content: center;
            font-weight: 500;
            font-size: 16px;
            color: #185fa5;
            flex-shrink: 0;
        }

        .info {
            flex: 1;
            min-width: 0;
        }

        .name {
            font-weight: 500;
            font-size: 15px;
            color: #111;
            margin-bottom: 6px;
        }

        .meta {
            display: flex;
            gap: 16px;
            flex-wrap: wrap;
        }

        .meta-item {
            font-size: 12px;
            color: #888;
        }

        .meta-item span {
            color: #111;
            font-weight: 500;
        }

        .meta-item .id-value {
            font-family: ui-monospace, 'Cascadia Code', 'Source Code Pro', monospace;
        }

    }
  `;