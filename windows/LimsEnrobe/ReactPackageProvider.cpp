#include "pch.h"
#include "ReactPackageProvider.h"
#include "CursorModule.h"
#include "NativeModules.h"

using namespace winrt::Microsoft::ReactNative;

namespace winrt::LimsEnrobe::implementation
{

void ReactPackageProvider::CreatePackage(IReactPackageBuilder const &packageBuilder) noexcept
{
    AddAttributedModules(packageBuilder, true);
    packageBuilder.AddModule(L"CursorModule", MakeModuleProvider<CursorModule>());
}

} // namespace winrt::LimsEnrobe::implementation
