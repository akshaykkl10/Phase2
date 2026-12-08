import { screen, render } from '@testing-library/react';
import FilterInputs from './FilterOptions';
import {describe, it, expect, vi} from 'vitest';
import { userEvent } from '@testing-library/user-event'

describe('FilterOptions', () => {
    const defaultProps = {
        search: '',
        setSearch: vi.fn(),
        status: '',
        setStatus: vi.fn(),
        priority: '',
        setPriority: vi.fn(),
        isSortStatus: false,
        setSortStatus: vi.fn(),
        onClear: vi.fn(),
    };
    it('renders the filter with prop values', () => {
        render(<FilterInputs
            {...defaultProps}
            search="testsearch"
            status='OPEN'
            priority='LOW'
            isSortStatus={true}
        />)
        expect(screen.getByLabelText(/search issues/i)).toHaveValue('testsearch');
        expect(screen.getByRole('combobox', { name: /status:/i })).toHaveValue('OPEN');
        expect(screen.getByLabelText(/priority:/i)).toHaveValue('LOW');
        expect(screen.getByLabelText(/sort by status/i)).toBeChecked();
    });
    it('calls setSearch when typing into search field', async() => {
        const user = userEvent.setup();
        const setSearch = vi.fn();
        render(<FilterInputs
            {...defaultProps}
            setSearch={setSearch}
        />)
        const searchInput = screen.getByLabelText(/search issues/i)
        await user.type(searchInput, 'test')
        expect(setSearch).toHaveBeenCalledTimes(4)
        expect(setSearch).toHaveBeenLastCalledWith('t')
    });

    it('calls setStatus and setPriority when selecting dropdown options', async () => {
        const user = userEvent.setup();
        const setStatus = vi.fn();
        const setPriority = vi.fn();

        render(
        <FilterInputs
            {...defaultProps}
            setStatus={setStatus}
            setPriority={setPriority}
        />
        );

        await user.selectOptions(screen.getByRole('combobox', { name: /status:/i }), 'IN_PROGRESS');
        expect(setStatus).toHaveBeenCalledWith('IN_PROGRESS');

        await user.selectOptions(screen.getByLabelText(/priority:/i), 'URGENT');
        expect(setPriority).toHaveBeenCalledWith('URGENT');
    });

    it('calls setSortStatus when toggling the checkbox', async () => {
        const user = userEvent.setup();
        const setSortStatus = vi.fn();

        render(
        <FilterInputs
            {...defaultProps}
            setSortStatus={setSortStatus}
        />
        );

        await user.click(screen.getByLabelText(/sort by status/i));
        expect(setSortStatus).toHaveBeenCalledWith(true);
    });

})