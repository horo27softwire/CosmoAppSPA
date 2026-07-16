import { useState, useEffect } from 'react'
import React from 'react';

export function CosmoForm() {
    const [query, setQuery] = useState('today');

    return(
        <form>
            <label>
                Query type:
                <select name="selectedQueryType" value={query} onChange={el => setQuery(el.currentTarget.value)}>
                    <option value="today">Today</option>
                    <option value="date">Custom Date</option>
                    <option value="interval">Interval</option>
                </select>
            </label>
        </form>
    );
}