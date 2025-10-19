#pragma once

#include "pch.h"
#include "NativeModules.h"

using namespace winrt::Microsoft::ReactNative;

namespace winrt::LimsEnrobe::implementation {

    REACT_MODULE(CursorModule);
    struct CursorModule {

        REACT_INIT(Initialize);
        void Initialize(ReactContext const& reactContext) noexcept;

        REACT_METHOD(SetArrow);
        void SetArrow() noexcept;

        REACT_METHOD(SetPointer);
        void SetPointer() noexcept;

        REACT_METHOD(SetCross);
        void SetCross() noexcept;

        REACT_METHOD(SetHelp);
        void SetHelp() noexcept;

        REACT_METHOD(SetIBeam);
        void SetIBeam() noexcept;

        REACT_METHOD(SetWait);
        void SetWait() noexcept;

        REACT_METHOD(SetSizeAll);
        void SetSizeAll() noexcept;

        REACT_METHOD(SetSizeNorthSouth);
        void SetSizeNorthSouth() noexcept;

        REACT_METHOD(SetSizeWestEast);
        void SetSizeWestEast() noexcept;

        REACT_METHOD(SetNo);
        void SetNo() noexcept;

        REACT_METHOD(SetDefault);
        void SetDefault() noexcept;

    private:
        ReactContext m_reactContext{nullptr};
    };

}