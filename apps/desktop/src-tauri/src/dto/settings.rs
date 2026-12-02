use nocterm_application::settings::TerminalAppearance;
use nocterm_domain::settings::AppTheme;
use serde::{Deserialize, Serialize};

#[derive(Debug, Clone, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct AppThemeResponse {
    value: &'static str,
}

impl From<AppTheme> for AppThemeResponse {
    fn from(value: AppTheme) -> Self {
        Self {
            value: value.as_str(),
        }
    }
}

#[derive(Debug, Clone, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct TerminalAppearanceResponse {
    font_size: u8,
    color_scheme: &'static str,
    highlight_preset: &'static str,
    highlight_overrides: String,
}

impl From<TerminalAppearance> for TerminalAppearanceResponse {
    fn from(value: TerminalAppearance) -> Self {
        Self {
            font_size: value.font_size,
            color_scheme: value.color_scheme.as_str(),
            highlight_preset: match value.highlight_preset.as_str() {
                "mobaxterm" => "mobaxterm",
                "high_contrast" => "high_contrast",
                _ => "theme",
            },
            highlight_overrides: value.highlight_overrides,
        }
    }
}

#[derive(Debug, Clone, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct SetTerminalAppearanceRequest {
    pub font_size: u8,
    pub color_scheme: String,
    pub highlight_preset: String,
    pub highlight_overrides: String,
}

#[derive(Debug, Clone, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct PrivacyModeResponse {
    enabled: bool,
}

impl From<bool> for PrivacyModeResponse {
    fn from(enabled: bool) -> Self {
        Self { enabled }
    }
}

#[derive(Debug, Clone, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct SetPrivacyModeRequest {
    pub enabled: bool,
}
