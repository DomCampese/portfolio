import React, { useEffect, useState, useRef } from 'react';
import { send } from '@emailjs/browser';
import ReCAPTCHABase from 'react-google-recaptcha';
import './contact-styles.css';
import { Header } from '@components/reusable';
import { MdCheckCircle, MdError } from 'react-icons/md';

type ReCaptchaHandle = Pick<ReCAPTCHABase, 'getValue' | 'reset'>
const ReCAPTCHA = ReCAPTCHABase as unknown as React.ComponentType<{
  sitekey: string
  ref?: React.Ref<ReCaptchaHandle>
}>;

interface ContactForm {
  from_name: string
  to_name: string
  message: string
  reply_to: string
}

const emptyForm: ContactForm = {
  from_name: '',
  to_name: 'Dom',
  message: '',
  reply_to: '',
};

const Contact = () => {
  const [toSend, setToSend] = useState(emptyForm);
  const [status, setStatus] = useState<'editing' | 'sending' | 'sent'>('editing');
  const [error, setError] = useState('');
  const sentHeading = useRef<HTMLHeadingElement>(null);

  // The button that had the focus is gone.
  useEffect(() => {
    if (status === 'sent') sentHeading.current?.focus();
  }, [status]);

  const siteKey = import.meta.env.VITE_RECAPTCHA_SITE_KEY as string | undefined;
  const recaptchaRef = useRef<ReCaptchaHandle>(null);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const recaptchaResponseToken = recaptchaRef.current?.getValue() ?? '';
    if (siteKey && !recaptchaResponseToken) {
      setError('Check the box above to show you\'re not a robot.');
      return;
    }
    recaptchaRef.current?.reset();
    setError('');
    setStatus('sending');

    const params = {
      ...toSend,
      'g-recaptcha-response': recaptchaResponseToken,
    };

    send(
      import.meta.env.VITE_EMAILJS_SERVICE_ID as string,
      import.meta.env.VITE_EMAILJS_TEMPLATE_ID as string,
      params,
      import.meta.env.VITE_EMAILJS_PUBLIC_KEY as string
    )
      .then((response) => {
        if (response.status !== 200) throw new Error();
        setStatus('sent');
      })
      .catch(() => {
        setError('That didn\'t send. Your message is still here, so please try again.');
        setStatus('editing');
      });
  };

  const startOver = () => {
    setToSend({ ...toSend, message: '' });
    setStatus('editing');
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setToSend({ ...toSend, [e.target.name]: e.target.value });
  };

  return (
    <div className='content contact-section full-height'>
      <Header>Contact</Header>
      <div className='form-wrapper'>
        {status === 'sent' ? (
          <div className='sent' role='status'>
            <h3 ref={sentHeading} tabIndex={-1}>
              <MdCheckCircle aria-hidden='true' />
              Message sent
            </h3>
            <p>Thanks, {toSend.from_name}. I'll reply to <b>{toSend.reply_to}</b>.</p>
            <button type='button' onClick={startOver}>Send another</button>
          </div>
        ) : (
          <form className='contact-form' onSubmit={onSubmit}>
            <label htmlFor='contact-name'>Name</label>
            <input
              type='text'
              id='contact-name'
              name='from_name'
              required
              autoComplete='name'
              placeholder='Your name'
              value={toSend.from_name}
              onChange={handleChange}
            />
            <label htmlFor='contact-email'>Email</label>
            <input
              type='email'
              id='contact-email'
              name='reply_to'
              required
              autoComplete='email'
              placeholder='Your email'
              value={toSend.reply_to}
              onChange={handleChange}
            />
            <label htmlFor='contact-message'>Message</label>
            <textarea
              id='contact-message'
              name='message'
              required
              placeholder='Your message'
              value={toSend.message}
              onChange={handleChange}
            />
            {siteKey && (
              <ReCAPTCHA
                ref={recaptchaRef}
                sitekey={siteKey}
              />
            )}
            {error && (
              <p className='send-error' role='alert'>
                <MdError aria-hidden='true' />
                {error}
              </p>
            )}
            <button style={{ marginTop: 10 }} type='submit' disabled={status === 'sending'}>
              {status === 'sending' ? 'Sending...' : 'Send Message'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export default Contact;
