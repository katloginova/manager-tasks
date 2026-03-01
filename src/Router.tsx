import {type JSX, useEffect, useState} from "react";

export type RouteParams = Record<string, string>;

export type RoutesType = {
    '/': () => JSX.Element;
    '/tasks/:id'?: (props: { params: RouteParams }) => JSX.Element;
    '*': () => JSX.Element;
};

const matchPath = (path: string, route: string): RouteParams | null => {
    const pathParts = path.split("/");
    const routeParts = route.split("/");

    if (routeParts.length !== pathParts.length) {
        return null;
    }

    const params: RouteParams = {};

    for (let i = 0; i < routeParts.length; i++) {
        if (routeParts[i].startsWith(":")) {
            const paramName = routeParts[i].slice(1);
            params[paramName] = pathParts[i];
        } else if (routeParts[i] !== pathParts[i]) {
            return null;
        }
    }

    return params;
};

const useRoute = () => {
    const [path, setPath] = useState(window.location.pathname);

    useEffect(() => {
        const onLocationChange = () => setPath(window.location.pathname);
        window.addEventListener("popstate", onLocationChange);

        return () => {
            window.removeEventListener("popstate", onLocationChange);
        };
    }, []);

    return path;
};

type RouterProps = {
    routes: RoutesType;
};

const Router = ({routes}: RouterProps) => {
    const path = useRoute();

    for (const route in routes) {
        const params = matchPath(path, route);

        if (params) {
            const Page = routes[route as keyof RoutesType];

            if (!Page) continue;

            return <Page params={params}/>;

        }
    }

    const NotFound = routes["*"];
    return <NotFound/>;
};

export default Router;