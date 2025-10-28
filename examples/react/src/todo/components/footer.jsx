import { useCallback, useMemo } from "react";
import { useLocation } from "react-router-dom";
import classnames from "classnames";

import { REMOVE_COMPLETED_ITEMS } from "../constants";

export function Footer({ todos, dispatch }) {
    const { pathname: route } = useLocation();

    const activeTodos = useMemo(() => todos.filter((todo) => !todo.completed), [todos]);

    const removeCompleted = useCallback(() => dispatch({ type: REMOVE_COMPLETED_ITEMS }), [dispatch]);

    const lastUpdated = useMemo(() => {
        if (todos.length === 0) return null;
        const latest = todos.reduce((latest, todo) => {
            const todoTime = new Date(todo.updatedAt || todo.createdAt);
            return !latest || todoTime > latest ? todoTime : latest;
        }, null);
        return latest ? latest.toLocaleString() : null;
    }, [todos]);

    // prettier-ignore
    if (todos.length === 0)
        return null;

    return (
        <footer className="footer" data-testid="footer">
            <span className="todo-count">{`${activeTodos.length} ${activeTodos.length === 1 ? "item" : "items"} left!`}</span>
            <ul className="filters" data-testid="footer-navigation">
                <li>
                    <a className={classnames({ selected: route === "/" })} href="#/">
                        All
                    </a>
                </li>
                <li>
                    <a className={classnames({ selected: route === "/active" })} href="#/active">
                        Active
                    </a>
                </li>
                <li>
                    <a className={classnames({ selected: route === "/completed" })} href="#/completed">
                        Completed
                    </a>
                </li>
            </ul>
            <button className="clear-completed" disabled={activeTodos.length === todos.length} onClick={removeCompleted}>
                Clear completed
            </button>
            {lastUpdated && (
                <div className="last-updated" style={{ fontSize: '11px', color: '#777', marginTop: '5px', textAlign: 'center' }}>
                    Last updated: {lastUpdated}
                </div>
            )}
        </footer>
    );
}
