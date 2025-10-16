import { useEffect, useRef, useState } from 'react'
import { ToolbarButton } from '@mui/x-data-grid'
import Tooltip from '@mui/material/Tooltip'
import Divider from '@mui/material/Divider'
import TextField from '@mui/material/TextField'
import InputAdornment from '@mui/material/InputAdornment'
import ClickAwayListener from '@mui/material/ClickAwayListener'
import SearchIcon from '@mui/icons-material/SearchOutlined'
import { useDebounce } from '@/hooks'

export type CustomToolbarQuickSearchProps = {
  shouldShowQuickSearch: boolean
  searchText: string
  onSearchTextChange: (_searchText: string) => void
}

export default function CustomToolbarQuickSearch(props: CustomToolbarQuickSearchProps) {
  const { shouldShowQuickSearch, searchText, onSearchTextChange } = props

  const [searchInputMode, setSearchInputMode] = useState(false)
  const [localSearch, setLocalSearch] = useState<string>(searchText)
  const searchInputRef = useRef<HTMLInputElement>(null)

  // Keep local search in sync if parent changes it externally, but don't clobber while typing
  useEffect(() => {
    if (!searchInputMode) {
      setLocalSearch(searchText)
    }
  }, [searchText, searchInputMode])

  // Debounce updates to parent to avoid frequent re-mounts that can steal focus
  const debouncedSearch = useDebounce(localSearch, 250)
  useEffect(() => {
    if (debouncedSearch !== searchText) {
      onSearchTextChange(debouncedSearch)
    }
  }, [debouncedSearch, searchText, onSearchTextChange])

  // Re-open quick search if it remounts while there is existing text (e.g., parent rerender)
  useEffect(() => {
    if (shouldShowQuickSearch && localSearch && !searchInputMode) {
      setSearchInputMode(true)
    }
  }, [shouldShowQuickSearch, localSearch, searchInputMode])

  // Always focus the input when quick search opens
  useEffect(() => {
    if (searchInputMode) {
      // Avoid re-focusing if input already has focus
      const el = searchInputRef.current
      if (el && document.activeElement !== el) {
        // next tick to ensure mount
        setTimeout(() => {
          el.focus()
        }, 0)
      }
    }
  }, [searchInputMode])

  const handleSearchButtonClick = () => {
    setSearchInputMode(true)
    // Focus the input after state update
    setTimeout(() => {
      searchInputRef.current?.focus()
    }, 0)
  }

  const handleSearchInputBlur = () => {
    // Keep the quick search open while there's text; only close on blur when empty
    if (!localSearch) {
      setSearchInputMode(false)
    }
  }

  const handleClickAway: React.ComponentProps<typeof ClickAwayListener>['onClickAway'] = (event) => {
    const el = searchInputRef.current
    if (!el) return
    // If the click target is the input or inside it (adornments), ignore
    if (event && event.target instanceof Node && el.parentElement && el.parentElement.contains(event.target)) {
      return
    }
    handleSearchInputBlur()
  }

  const handleSearchInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setLocalSearch(event.target.value)
  }

  const handleSearchInputKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Enter') {
      event.preventDefault()
      // Flush latest value immediately on Enter
      onSearchTextChange(localSearch)
      // Explicitly close on Enter regardless of text
      setSearchInputMode(false)
    } else if (event.key === 'Escape') {
      setLocalSearch('')
      onSearchTextChange('')
      // Explicitly close on Escape
      setSearchInputMode(false)
    }
  }

  if (!shouldShowQuickSearch) {
    return null
  }

  if (searchInputMode || !!localSearch) {
    return (
      <>
        <Divider orientation='vertical' variant='middle' flexItem sx={{ mx: 0.5 }} />
        <ClickAwayListener onClickAway={handleClickAway}>
          <TextField
            // Auto focus when the quick search is visible
            autoFocus
            size='small'
            placeholder='Quick search...'
            value={localSearch}
            onChange={handleSearchInputChange}
            onKeyDown={handleSearchInputKeyDown}
            slotProps={{
              input: {
                // Focus the real input element, not the root div
                inputRef: searchInputRef,
                startAdornment: (
                  <InputAdornment position='start'>
                    <SearchIcon fontSize='small' />
                  </InputAdornment>
                ),
              },
            }}
            sx={{ minWidth: 250 }}
          />
        </ClickAwayListener>
      </>
    )
  }

  return (
    <>
      <Divider orientation='vertical' variant='middle' flexItem sx={{ mx: 0.5 }} />
      <Tooltip title='Quick Search'>
        <ToolbarButton onClick={handleSearchButtonClick}>
          <SearchIcon fontSize='small' />
        </ToolbarButton>
      </Tooltip>
    </>
  )
}
