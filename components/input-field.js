class InputField extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: 'open' });
    }

    connectedCallback() {
        const label = this.getAttribute('label') || '';
        const type = this.getAttribute('type') || 'text';
        const placeholder = this.getAttribute('placeholder') || '';
        const icon = this.getAttribute('icon') || '';
        const required = this.hasAttribute('required');

        this.shadowRoot.innerHTML = `
            <style>
                .input-container {
                    margin-bottom: 1.5rem;
                }
                .input-label {
                    display: block;
                    color: #374151;
                    font-size: 0.875rem;
                    font-weight: 500;
                    margin-bottom: 0.5rem;
                }
                .input-wrapper {
                    position: relative;
                }
                .input-icon {
                    position: absolute;
                    top: 0;
                    bottom: 0;
                    left: 0.75rem;
                    display: flex;
                    align-items: center;
                    pointer-events: none;
                    color: #9CA3AF;
                }
                .input-field {
                    width: 100%;
                    padding-left: 2.5rem;
                    padding-right: 0.75rem;
                    padding-top: 0.5rem;
                    padding-bottom: 0.5rem;
                    border: 1px solid #D1D5DB;
                    border-radius: 0.5rem;
                    font-size: 0.875rem;
                    line-height: 1.25rem;
                }
                .input-field:focus {
                    outline: none;
                    ring: 2px;
                    ring-color: #6366F1;
                    border-color: #6366F1;
                }
            </style>
            <div class="input-container">
                <label class="input-label">${label}</label>
                <div class="input-wrapper">
                    <div class="input-icon">
                        <i data-feather="${icon}"></i>
                    </div>
                    <input class="input-field" type="${type}" placeholder="${placeholder}" ${required ? 'required' : ''}>
                </div>
            </div>
        `;
        
        // Initialize feather icons
        if (window.feather) {
            window.feather.replace({ class: 'feather-icon' });
        }
    }
}

customElements.define('input-field', InputField);