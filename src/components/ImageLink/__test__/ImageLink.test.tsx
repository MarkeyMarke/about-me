import { fireEvent, render, screen, within } from '@testing-library/react';
import { ImageLink } from '../ImageLink';
import sjsuLogo from '../../../images/sjsuLogo.png';
import styles from '../__styles__/ImageLink.module.scss';

const { photo, loading, missing, waiting } = styles as Record<
    'photo' | 'loading' | 'missing' | 'waiting',
    string
>;

const circleOf = (link: HTMLElement) => link.parentElement;

describe('ImageLink', () => {
    test('render content', () => {
        const { container } = render(
            <ImageLink
                href="#anHref"
                subText="Sub text"
                image={sjsuLogo}
                imageAltText="Alt text"
            />,
        );
        const link = screen.getByRole('link');
        expect(link).toHaveAttribute('href', '#anHref');
        expect(within(link).getByRole('img')).toHaveAttribute(
            'alt',
            'Alt text',
        );
        expect(container).toHaveTextContent('Sub text');
    });

    test('fill the circle with a photo', () => {
        const { unmount } = render(
            <ImageLink
                href="#anHref"
                image={sjsuLogo}
                imageAltText="Avatar"
                imageFit="photo"
            />,
        );
        expect(screen.getByRole('img')).toHaveClass(photo);
        unmount();

        render(
            <ImageLink href="#anHref" image={sjsuLogo} imageAltText="Logo" />,
        );
        expect(screen.getByRole('img')).not.toHaveClass(photo);
    });

    test('shimmer until the image has loaded', () => {
        const onImageLoad = vi.fn();
        render(
            <ImageLink
                href="#profile"
                image="avatar.png"
                imageAltText="Avatar"
                imageStatus="loading"
                onImageLoad={onImageLoad}
            />,
        );
        const link = screen.getByRole('link', { name: 'Avatar' });
        const image = within(link).getByRole('img');
        expect(circleOf(link)).toHaveClass(loading);
        expect(image).toHaveClass(waiting);

        fireEvent.load(image);

        expect(onImageLoad).toHaveBeenCalled();
    });

    test('report an image that fails to load', () => {
        const onImageError = vi.fn();
        render(
            <ImageLink
                href="#profile"
                image="broken.png"
                imageAltText="Avatar"
                imageStatus="loading"
                onImageError={onImageError}
            />,
        );

        fireEvent.error(screen.getByRole('img'));

        expect(onImageError).toHaveBeenCalled();
    });

    test('keep the link named while no image is chosen yet', () => {
        render(
            <ImageLink
                href="#profile"
                imageAltText="Avatar"
                imageStatus="loading"
            />,
        );

        const link = screen.getByRole('link', { name: 'Avatar' });
        expect(link.querySelector('img')).not.toBeInTheDocument();
        expect(circleOf(link)).toHaveClass(loading);
    });

    test('show a plain disc when there is no image to show', () => {
        render(
            <ImageLink
                href="#profile"
                image="broken.png"
                imageAltText="Avatar"
                imageStatus="missing"
            />,
        );

        const link = screen.getByRole('link', { name: 'Avatar' });
        expect(link.querySelector('img')).not.toBeInTheDocument();
        expect(circleOf(link)).toHaveClass(missing);
        expect(circleOf(link)).not.toHaveClass(loading);
    });

    test('show a ready image without waiting', () => {
        render(
            <ImageLink href="#anHref" image={sjsuLogo} imageAltText="Logo" />,
        );

        const image = screen.getByRole('img');
        expect(image).not.toHaveClass(waiting);
        expect(image).not.toHaveAttribute('class');
    });
});
