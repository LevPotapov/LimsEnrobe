#include "pch.h"
#include "CursorModule.h"
#include <winrt/Windows.UI.Core.h>

using namespace winrt;
using namespace winrt::Windows::UI::Core;
using namespace winrt::Microsoft::ReactNative;

namespace winrt::LimsEnrobe::implementation {

    void CursorModule::Initialize(ReactContext const& reactContext) noexcept {
        m_reactContext = reactContext;
    }

    void CursorModule::SetArrow() noexcept {
        m_reactContext.UIDispatcher().Post([this]() {
            try {
                auto coreWindow = CoreWindow::GetForCurrentThread();
                if (coreWindow) {
                    coreWindow.PointerCursor(CoreCursor(CoreCursorType::Arrow, 0));
                }
            } catch (...) {}
        });
    }

    void CursorModule::SetPointer() noexcept {
        m_reactContext.UIDispatcher().Post([this]() {
            try {
                auto coreWindow = CoreWindow::GetForCurrentThread();
                if (coreWindow) {
                    coreWindow.PointerCursor(CoreCursor(CoreCursorType::Hand, 0));
                }
            } catch (...) {}
        });
    }

    void CursorModule::SetCross() noexcept {
        m_reactContext.UIDispatcher().Post([this]() {
            try {
                auto coreWindow = CoreWindow::GetForCurrentThread();
                if (coreWindow) {
                    coreWindow.PointerCursor(CoreCursor(CoreCursorType::Cross, 0));
                }
            } catch (...) {}
        });
    }

    void CursorModule::SetHelp() noexcept {
        m_reactContext.UIDispatcher().Post([this]() {
            try {
                auto coreWindow = CoreWindow::GetForCurrentThread();
                if (coreWindow) {
                    coreWindow.PointerCursor(CoreCursor(CoreCursorType::Help, 0));
                }
            } catch (...) {}
        });
    }

    void CursorModule::SetIBeam() noexcept {
        m_reactContext.UIDispatcher().Post([this]() {
            try {
                auto coreWindow = CoreWindow::GetForCurrentThread();
                if (coreWindow) {
                    coreWindow.PointerCursor(CoreCursor(CoreCursorType::IBeam, 0));
                }
            } catch (...) {}
        });
    }

    void CursorModule::SetWait() noexcept {
        m_reactContext.UIDispatcher().Post([this]() {
            try {
                auto coreWindow = CoreWindow::GetForCurrentThread();
                if (coreWindow) {
                    coreWindow.PointerCursor(CoreCursor(CoreCursorType::Wait, 0));
                }
            } catch (...) {}
        });
    }

    void CursorModule::SetSizeAll() noexcept {
        m_reactContext.UIDispatcher().Post([this]() {
            try {
                auto coreWindow = CoreWindow::GetForCurrentThread();
                if (coreWindow) {
                    coreWindow.PointerCursor(CoreCursor(CoreCursorType::SizeAll, 0));
                }
            } catch (...) {}
        });
    }

    void CursorModule::SetSizeNorthSouth() noexcept {
        m_reactContext.UIDispatcher().Post([this]() {
            try {
                auto coreWindow = CoreWindow::GetForCurrentThread();
                if (coreWindow) {
                    coreWindow.PointerCursor(CoreCursor(CoreCursorType::SizeNorthSouth, 0));
                }
            } catch (...) {}
        });
    }

    void CursorModule::SetSizeWestEast() noexcept {
        m_reactContext.UIDispatcher().Post([this]() {
            try {
                auto coreWindow = CoreWindow::GetForCurrentThread();
                if (coreWindow) {
                    coreWindow.PointerCursor(CoreCursor(CoreCursorType::SizeWestEast, 0));
                }
            } catch (...) {}
        });
    }

    void CursorModule::SetNo() noexcept {
        m_reactContext.UIDispatcher().Post([this]() {
            try {
                auto coreWindow = CoreWindow::GetForCurrentThread();
                if (coreWindow) {
                    coreWindow.PointerCursor(CoreCursor(CoreCursorType::UniversalNo, 0));
                }
            } catch (...) {}
        });
    }

    void CursorModule::SetDefault() noexcept {
        SetArrow();
    }

}