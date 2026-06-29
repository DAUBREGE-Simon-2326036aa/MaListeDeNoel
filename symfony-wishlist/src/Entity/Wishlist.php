<?php

namespace App\Entity;

use App\Repository\WishlistRepository;
use Doctrine\Common\Collections\ArrayCollection;
use Doctrine\Common\Collections\Collection;
use Doctrine\ORM\Mapping as ORM;
use Symfony\Component\Serializer\Attribute\Groups;
use Symfony\Component\Uid\Uuid;
use Symfony\Component\Validator\Constraints as Assert;

#[ORM\Entity(repositoryClass: WishlistRepository::class)]
class Wishlist
{
    #[ORM\Id]
    #[ORM\GeneratedValue]
    #[ORM\Column]
    #[Groups(['wishlist:read'])]
    private ?int $id = null;

    #[ORM\Column(length: 255)]
    #[Assert\NotBlank]
    #[Groups(['wishlist:read'])]
    private ?string $name = null;

    #[ORM\Column(length: 64, unique: true)]
    #[Groups(['wishlist:read'])]
    private ?string $shareToken = null;

    #[ORM\ManyToOne(inversedBy: 'wishlists')]
    #[ORM\JoinColumn(nullable: false)]
    #[Groups(['wishlist:read'])]
    private ?User $owner = null;

    #[ORM\OneToMany(mappedBy: 'wishlist', targetEntity: Gift::class, orphanRemoval: true)]
    #[Groups(['wishlist:read'])]
    private Collection $gifts;

    #[ORM\Column]
    #[Groups(['wishlist:read'])]
    private ?\DateTimeImmutable $createdAt = null;

    public function __construct()
    {
        $this->gifts = new ArrayCollection();
        $this->shareToken = Uuid::v4()->toRfc4122();
        $this->createdAt = new \DateTimeImmutable();
    }

    public function getId(): ?int
    {
        return $this->id;
    }

    public function getName(): ?string
    {
        return $this->name;
    }
    public function setName(string $name): static
    {
        $this->name = $name;
        return $this;
    }

    public function getShareToken(): ?string
    {
        return $this->shareToken;
    }

    public function getOwner(): ?User
    {
        return $this->owner;
    }
    public function setOwner(?User $owner): static
    {
        $this->owner = $owner;
        return $this;
    }

    public function getCreatedAt(): ?\DateTimeImmutable
    {
        return $this->createdAt;
    }

    public function getGifts(): Collection
    {
        return $this->gifts;
    }
    public function addGift(Gift $gift): static
    {
        if (!$this->gifts->contains($gift)) {
            $this->gifts->add($gift);
            $gift->setWishlist($this);
        }
        return $this;
    }
    public function removeGift(Gift $gift): static
    {
        if ($this->gifts->removeElement($gift)) {
            if ($gift->getWishlist() === $this) {
                $gift->setWishlist(null);
            }
        }
        return $this;
    }
}