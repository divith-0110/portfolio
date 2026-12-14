FROM php:8.2-apache

# Copy the website into Apache's document root.
COPY . /var/www/html/

# Enable Apache URL rewriting for future PHP routes.
RUN a2enmod rewrite \
    && chown -R www-data:www-data /var/www/html

EXPOSE 80
