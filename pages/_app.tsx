import '../style/globals.css';
import { AppProps } from 'next/app';
import Header from '../components/header/Header';
import { ThemeProvider } from '../components/contexts/Theme';
import { useRouter } from 'next/router';

function MyApp({ Component, pageProps }: AppProps) {
  const router = useRouter();
  const excludedRoutes = ['/AdminAuth/signin', '/AdminAuth/signup']; 

  return (
    <ThemeProvider>
      <div
        className="min-h-screen transition-colors duration-200 
                    dark:bg-gray-900 dark:text-white 
                    light:bg-white light:text-gray-900"
      >
        {!excludedRoutes.includes(router.pathname) && <Header />}
        <Component {...pageProps} />
      </div>
    </ThemeProvider>
  );
}

export default MyApp;
