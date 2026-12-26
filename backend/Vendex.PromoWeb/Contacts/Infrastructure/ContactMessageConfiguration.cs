using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using Vendex.PromoWeb.Contacts.Domain;

namespace Vendex.PromoWeb.Contacts.Infrastructure;

public sealed class ContactMessageConfiguration : IEntityTypeConfiguration<ContactMessage>
{
    public void Configure(EntityTypeBuilder<ContactMessage> builder)
    {
        builder.ToTable("contact_messages", table =>
        {
            table.HasCheckConstraint(
                "ck_contact_messages_full_name_length",
                $"char_length(full_name) BETWEEN 1 AND {ContactMessage.FullNameMaxLength}");
            table.HasCheckConstraint(
                "ck_contact_messages_company_name_length",
                $"char_length(company_name) BETWEEN 1 AND {ContactMessage.CompanyNameMaxLength}");
            table.HasCheckConstraint(
                "ck_contact_messages_email_length",
                $"char_length(email) BETWEEN 3 AND {ContactMessage.EmailMaxLength}");
            table.HasCheckConstraint(
                "ck_contact_messages_phone_length",
                $"phone IS NULL OR char_length(phone) BETWEEN 1 AND {ContactMessage.PhoneMaxLength}");
            table.HasCheckConstraint(
                "ck_contact_messages_message_length",
                $"char_length(message) BETWEEN {ContactMessage.MessageMinLength} AND {ContactMessage.MessageMaxLength}");
            table.HasCheckConstraint(
                "ck_contact_messages_interest",
                "interest IN ('trial', 'demo', 'info')");
            table.HasCheckConstraint(
                "ck_contact_messages_status",
                "status IN ('NEW', 'CONTACTED', 'CLOSED')");
        });

        builder.HasKey(message => message.Id);
        builder.Property(message => message.Id)
            .HasColumnName("id")
            .ValueGeneratedNever();

        builder.Property(message => message.FullName)
            .HasColumnName("full_name")
            .HasColumnType("text")
            .IsRequired();

        builder.Property(message => message.CompanyName)
            .HasColumnName("company_name")
            .HasColumnType("text")
            .IsRequired();

        builder.Property(message => message.Email)
            .HasColumnName("email")
            .HasColumnType("text")
            .IsRequired();

        builder.Property(message => message.Phone)
            .HasColumnName("phone")
            .HasColumnType("text");

        builder.Property(message => message.Interest)
            .HasColumnName("interest")
            .HasColumnType("text")
            .IsRequired();

        builder.Property(message => message.Message)
            .HasColumnName("message")
            .HasColumnType("text")
            .IsRequired();

        builder.Property(message => message.Status)
            .HasColumnName("status")
            .HasColumnType("text")
            .IsRequired();

        builder.Property(message => message.CreatedAt)
            .HasColumnName("created_at")
            .IsRequired();

        builder.HasIndex(message => message.CreatedAt)
            .HasDatabaseName("ix_contact_messages_created_at");

        builder.HasIndex(message => new { message.Status, message.CreatedAt })
            .HasDatabaseName("ix_contact_messages_status_created_at");
    }
}
