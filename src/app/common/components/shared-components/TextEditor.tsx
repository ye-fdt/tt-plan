import React from 'react'
import { useEffect, useRef, useState } from 'react'

/**
 * Init Props type
 */
type Props = {
  value?: string
  onChange?: () => void
  name?: string
  label?: string
  type?: string
  readOnly?: boolean
}

/**
 * Text editor component
 *
 * @returns {JSX.Element}
 */
const TextEditor = (props: Props): JSX.Element => {
  /**
   * Init props
   */
  const { value, onChange, name, label, type, readOnly } = props
  /**
   * Init editor reference
   */
  const editorRef = useRef()
  /**
   * Init states
   */
  const [editorLoaded, setEditorLoaded] = useState(false)

  /**
   * Init data
   */
  const { CKEditor, ClassicEditor }: any = editorRef.current || {}
  /**
   * Init useEffect
   */
  useEffect(() => {
    editorRef.current = {
      CKEditor: require('@ckeditor/ckeditor5-react').CKEditor,
      ClassicEditor: require('@ckeditor/ckeditor5-build-classic'),
    } as any

    setEditorLoaded(true)
  }, [])

  /**
   * Return JSX content
   */
  return (
    <>
      {editorLoaded ? (
        <CKEditor
        data-test="editor"
          config={{
            toolbar: [
              'heading',
              '|',
              'bold',
              'italic',
              'link',
              'bulletedList',
              'numberedList',
              'blockQuote',
            ],
          }}
          readOnly={readOnly ? readOnly : false}
          type={type}
          name={name ? name : ''}
          editor={ClassicEditor}
          data={value}
          label={label}
          onChange={onChange}
        />
      ) : (
        <p>Loading...</p>
      )}
    </>
  )
}

export default TextEditor
