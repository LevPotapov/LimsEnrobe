#include "pch.h"

#include "App.h"

#include "AutolinkedNativeModules.g.h"
#include "ReactPackageProvider.h"

#include <winrt/Windows.UI.ViewManagement.h>
#include <winrt/Windows.UI.h>
#include <winrt/Windows.ApplicationModel.Core.h>

using namespace winrt;
using namespace xaml;
using namespace xaml::Controls;
using namespace xaml::Navigation;

using namespace Windows::ApplicationModel;
using namespace Windows::UI::ViewManagement;
using namespace Windows::UI;
using namespace Windows::ApplicationModel::Core;

namespace winrt::LimsEnrobe::implementation
{
/// <summary>
/// Initializes the singleton application object.  This is the first line of
/// authored code executed, and as such is the logical equivalent of main() or
/// WinMain().
/// </summary>
App::App() noexcept
{
#if BUNDLE
    JavaScriptBundleFile(L"index.windows");
    InstanceSettings().UseFastRefresh(false);
#else
    JavaScriptBundleFile(L"index");
    InstanceSettings().UseFastRefresh(true);
#endif

#if _DEBUG
    InstanceSettings().UseDirectDebugger(true);
    InstanceSettings().UseDeveloperSupport(true);
#else
    InstanceSettings().UseDirectDebugger(false);
    InstanceSettings().UseDeveloperSupport(false);
#endif

    RegisterAutolinkedNativeModulePackages(PackageProviders()); // Includes any autolinked modules

    PackageProviders().Append(make<ReactPackageProvider>()); // Includes all modules in this project

    InitializeComponent();
}

/// <summary>
/// Invoked when the application is launched normally by the end user.  Other entry points
/// will be used such as when the application is launched to open a specific file.
/// </summary>
/// <param name="e">Details about the launch request and process.</param>
void App::OnLaunched(activation::LaunchActivatedEventArgs const& e)
{
    super::OnLaunched(e);
    
    try {
        auto titleBar = ApplicationView::GetForCurrentView().TitleBar();
        
        // Цвета
        Color backgroundColor = ColorHelper::FromArgb(255, 32, 54, 140);  // Синий #20368c
        Color foregroundColor = ColorHelper::FromArgb(255, 255, 255, 255); // Белый
        Color buttonBgColor = ColorHelper::FromArgb(255, 32, 54, 140);    // ← ТОТ ЖЕ СИНИЙ
        Color hoverBg = ColorHelper::FromArgb(255, 26, 45, 115);    // ← Темно-синий #1a2d73
        Color pressedBg = ColorHelper::FromArgb(255, 21, 36, 88);   // ← Еще темнее #152458
    
        // Title bar фон и текст
        titleBar.BackgroundColor(backgroundColor);
        titleBar.ForegroundColor(foregroundColor);
        
        // Кнопки - СИНИЙ фон (тот же что и bar), белые иконки
        titleBar.ButtonBackgroundColor(buttonBgColor);  // ← СИНИЙ
        titleBar.ButtonForegroundColor(foregroundColor);
        
        // При наведении - СЕРЫЙ фон
        titleBar.ButtonHoverBackgroundColor(hoverBg);  // ← СЕРЫЙ
        titleBar.ButtonHoverForegroundColor(foregroundColor);
        
        // При нажатии - темнее серый
        titleBar.ButtonPressedBackgroundColor(pressedBg);  // ← ТЕМНО-СЕРЫЙ
        titleBar.ButtonPressedForegroundColor(foregroundColor);
        
        // Неактивное окно - тот же синий
        titleBar.InactiveBackgroundColor(backgroundColor);
        titleBar.InactiveForegroundColor(foregroundColor);
        titleBar.ButtonInactiveBackgroundColor(buttonBgColor);  // ← СИНИЙ
        titleBar.ButtonInactiveForegroundColor(foregroundColor);
    } catch (...) {
    }
  
    Frame rootFrame = Window::Current().Content().as<Frame>();
    rootFrame.Navigate(xaml_typename<MainPage>(), box_value(e.Arguments()));
}

/// <summary>
/// Invoked when the application is activated by some means other than normal launching.
/// </summary>
void App::OnActivated(Activation::IActivatedEventArgs const &e) {
  auto preActivationContent = Window::Current().Content();
  super::OnActivated(e);
  if (!preActivationContent && Window::Current()) {
    Frame rootFrame = Window::Current().Content().as<Frame>();
    rootFrame.Navigate(xaml_typename<MainPage>(), nullptr);
  }
}

/// <summary>
/// Invoked when application execution is being suspended.  Application state is saved
/// without knowing whether the application will be terminated or resumed with the contents
/// of memory still intact.
/// </summary>
/// <param name="sender">The source of the suspend request.</param>
/// <param name="e">Details about the suspend request.</param>
void App::OnSuspending([[maybe_unused]] IInspectable const& sender, [[maybe_unused]] SuspendingEventArgs const& e)
{
    // Save application state and stop any background activity
}

/// <summary>
/// Invoked when Navigation to a certain page fails
/// </summary>
/// <param name="sender">The Frame which failed navigation</param>
/// <param name="e">Details about the navigation failure</param>
void App::OnNavigationFailed(IInspectable const&, NavigationFailedEventArgs const& e)
{
    throw hresult_error(E_FAIL, hstring(L"Failed to load Page ") + e.SourcePageType().Name);
}

} // namespace winrt::LimsEnrobe::implementation
